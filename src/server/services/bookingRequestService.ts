import 'server-only';

import { Prisma } from '@prisma/client';

import { SITE } from '@/constants/site';
import { estimatePrice, RESTAURANT_SERVICE_ID, type Catalog } from '@/data/catalog';
import { prisma } from '@/server/db';
import { isEmailConfigured, sendEmail } from '@/server/email/brevo';
import { getContactSettings } from '@/server/services/settingsService';
import { getTelegramStatus, notifyTelegram } from '@/server/services/telegramService';

/**
 * Yêu cầu đặt lịch (không cần tài khoản, không thanh toán online).
 * Lưu vào bảng Lead có sẵn với type = 'dat-lich'; chi tiết và trạng thái
 * nằm trong payload. Nhân viên gọi xác nhận, khách trả tiền tại quầy.
 */

export const BOOKING_REQUEST_TYPE = 'dat-lich';

export const BOOKING_REQUEST_STATUSES = ['new', 'called', 'confirmed', 'cancelled'] as const;
export type BookingRequestStatus = (typeof BOOKING_REQUEST_STATUSES)[number];

export interface BookingRequestInput {
  serviceId: string;
  date: string; // YYYY-MM-DD
  time: string; // HH:mm
  people: number;
  clubRental: boolean;
  fullName: string;
  phone: string;
  email: string;
  address: string;
  note: string;
}

export interface BookingRequestRow {
  id: string;
  serviceName: string;
  date: string;
  time: string;
  people: number;
  clubRental: boolean;
  total: number | null;
  fullName: string;
  phone: string;
  email: string;
  address: string;
  note: string;
  status: BookingRequestStatus;
  createdAt: string;
}

interface Payload {
  serviceId: string;
  serviceName: string;
  date: string;
  time: string;
  people: number;
  clubRental: boolean;
  total: number | null;
  fullName: string;
  phone: string;
  email: string;
  address: string;
  note: string;
  status: BookingRequestStatus;
}

const viDate = (iso: string) => iso.split('-').reverse().join('/');

/** Admin chia yêu cầu làm hai mục: đặt sân golf (sân tập, ra sân…) và đặt bàn nhà hàng. */
export type BookingKind = 'golf' | 'restaurant';

export const bookingKindOf = (serviceId: string | undefined): BookingKind =>
  serviceId === RESTAURANT_SERVICE_ID ? 'restaurant' : 'golf';

/** Trang Admin của từng loại. Đặt sân giữ đường dẫn cũ để link đã gửi trước đây vẫn đúng. */
export const BOOKING_ADMIN_PAGE = {
  golf: '/admin/booking-requests',
  restaurant: '/admin/restaurant-bookings',
} as const satisfies Record<BookingKind, string>;

export function serviceNameOf(catalog: Catalog, serviceId: string): string | null {
  if (serviceId === RESTAURANT_SERVICE_ID) return 'Đặt bàn nhà hàng';
  // Gói hội viên mua tại quầy — không nhận qua form đặt lịch.
  return (
    catalog.services.find((s) => s.id === serviceId && s.visible && s.group !== 'member')?.name ??
    null
  );
}

export async function createBookingRequest(
  catalog: Catalog,
  input: BookingRequestInput,
): Promise<{ id: string; total: number | null }> {
  const serviceName = serviceNameOf(catalog, input.serviceId);
  if (!serviceName) throw new Error('UNKNOWN_SERVICE');

  const isRestaurant = input.serviceId === RESTAURANT_SERVICE_ID;
  const clubRental = !isRestaurant && input.clubRental;
  // Tính lại giá ở server — không tin số tiền từ trình duyệt.
  const { total } = estimatePrice(catalog, {
    serviceId: input.serviceId,
    people: input.people,
    clubRental,
  });

  const payload: Payload = {
    serviceId: input.serviceId,
    serviceName,
    date: input.date,
    time: input.time,
    people: input.people,
    clubRental,
    total,
    fullName: input.fullName,
    phone: input.phone,
    email: input.email,
    address: input.address,
    note: input.note,
    status: 'new',
  };

  const totalText = total ? ` · ${new Intl.NumberFormat('vi-VN').format(total)}đ` : '';
  const lead = await prisma.lead.create({
    data: {
      type: BOOKING_REQUEST_TYPE,
      summary:
        `${serviceName} · ${input.people} người · ${viDate(input.date)} ${input.time}${totalText}`.slice(
          0,
          300,
        ),
      name: input.fullName,
      phone: input.phone,
      email: input.email || null,
      payload: payload as unknown as Prisma.InputJsonObject,
    },
    select: { id: true },
  });
  return { id: lead.id, total };
}

const asStatus = (v: unknown): BookingRequestStatus =>
  BOOKING_REQUEST_STATUSES.includes(v as BookingRequestStatus)
    ? (v as BookingRequestStatus)
    : 'new';

export async function listBookingRequests(
  kind?: BookingKind,
  limit = 500,
): Promise<BookingRequestRow[]> {
  try {
    const rows = await prisma.lead.findMany({
      where: { type: BOOKING_REQUEST_TYPE },
      orderBy: { createdAt: 'desc' },
      take: limit,
    });
    // Lọc theo loại ở đây (ít bản ghi): yêu cầu cũ thiếu serviceId được tính là đặt sân.
    const ofKind = kind
      ? rows.filter(
          (r) => bookingKindOf((r.payload as Partial<Payload> | null)?.serviceId) === kind,
        )
      : rows;
    return ofKind.map((r) => {
      const p = (r.payload ?? {}) as Partial<Payload>;
      return {
        id: r.id,
        serviceName: p.serviceName ?? r.summary,
        date: p.date ?? '',
        time: p.time ?? '',
        people: p.people ?? 1,
        clubRental: Boolean(p.clubRental),
        total: typeof p.total === 'number' ? p.total : null,
        fullName: p.fullName ?? r.name ?? '',
        phone: p.phone ?? r.phone ?? '',
        email: p.email ?? r.email ?? '',
        address: p.address ?? '',
        note: p.note ?? '',
        status: asStatus(p.status),
        createdAt: r.createdAt.toISOString(),
      };
    });
  } catch {
    return [];
  }
}

export async function setBookingRequestStatus(
  id: string,
  status: BookingRequestStatus,
): Promise<void> {
  const lead = await prisma.lead.findFirst({ where: { id, type: BOOKING_REQUEST_TYPE } });
  if (!lead) throw new Error('NOT_FOUND');
  const payload = { ...((lead.payload ?? {}) as Record<string, unknown>), status };
  await prisma.lead.update({
    where: { id },
    data: {
      payload: payload as Prisma.InputJsonObject,
      handled: status === 'confirmed' || status === 'cancelled',
    },
  });
}

const escapeHtml = (v: string) =>
  v.replace(
    /[&<>"']/g,
    (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!,
  );

/**
 * Báo nhân viên khi có yêu cầu mới: qua Telegram nếu đã kết nối trong Admin → Cấu hình;
 * chưa kết nối thì tạm gửi email (nếu có Brevo). Yêu cầu luôn có sẵn trong Admin.
 */
export async function notifyStaffOfBookingRequest(
  catalog: Catalog,
  input: BookingRequestInput,
  total: number | null,
): Promise<void> {
  try {
    const service = serviceNameOf(catalog, input.serviceId) ?? input.serviceId;
    const rows: [string, string][] = [
      ['Dịch vụ', service],
      ['Ngày giờ', `${viDate(input.date)} lúc ${input.time}`],
      ['Số người', String(input.people)],
      ...(input.clubRental ? ([['Thuê gậy', 'Có']] as [string, string][]) : []),
      ...(total
        ? ([['Tạm tính', `${new Intl.NumberFormat('vi-VN').format(total)}đ`]] as [string, string][])
        : []),
      ['Khách', input.fullName],
      ['Điện thoại', input.phone],
      ...(input.email ? ([['Email', input.email]] as [string, string][]) : []),
      ...(input.address ? ([['Địa chỉ', input.address]] as [string, string][]) : []),
      ...(input.note ? ([['Ghi chú', input.note]] as [string, string][]) : []),
    ];
    const { connected } = await getTelegramStatus();
    if (connected) {
      await notifyTelegram(
        [
          bookingKindOf(input.serviceId) === 'restaurant'
            ? '🍽️ Đặt bàn nhà hàng — khách mới trên website'
            : '⛳ Đặt sân golf — khách mới trên website',
          '',
          ...rows.map(([k, v]) => `${k}: ${v}`),
          '',
          `Gọi khách xong, cập nhật tại: ${SITE.url}${BOOKING_ADMIN_PAGE[bookingKindOf(input.serviceId)]}`,
        ].join('\n'),
      );
      return;
    }

    if (!isEmailConfigured()) return;
    const { email } = await getContactSettings();
    if (!email) return;
    const html = `<p>Có yêu cầu mới trên website — vui lòng gọi xác nhận cho khách.</p><table cellpadding="6">${rows
      .map(
        ([k, v]) => `<tr><td><strong>${escapeHtml(k)}</strong></td><td>${escapeHtml(v)}</td></tr>`,
      )
      .join('')}</table><p>Xem và cập nhật trạng thái tại Admin → Yêu cầu đặt lịch.</p>`;
    await sendEmail({
      to: email,
      subject: `[Đặt lịch] ${service} · ${viDate(input.date)} ${input.time} · ${input.fullName}`,
      html,
    });
  } catch (e) {
    console.error('[booking-request] Báo nhân viên thất bại:', e);
  }
}
