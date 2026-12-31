import { NextResponse } from 'next/server';
import { z } from 'zod';

import { LEAD_TYPE_LABEL } from '@/lib/lead-details';
import { getAdminSession } from '@/server/auth/current-admin';
import { roleHasPermission } from '@/server/rbac';
import {
  listBookingRequests,
  type BookingRequestRow,
} from '@/server/services/bookingRequestService';
import { listLeads, type AdminLeadRow } from '@/server/services/leadService';
import { buildXlsx, type Cell, type SheetColumn } from '@/server/xlsx';

/**
 * Tải dữ liệu khách gửi qua web về file Excel: Đơn Golf, Đơn Nhà Hàng hoặc Liên hệ.
 * Lọc theo ngày gửi (giờ Việt Nam), bỏ trống là lấy tất cả.
 */

const day = z
  .string()
  .regex(/^\d{4}-\d{2}-\d{2}$/)
  .optional()
  .or(z.literal('').transform(() => undefined));

const query = z.object({
  kind: z.enum(['golf', 'restaurant', 'contact']),
  from: day,
  to: day,
});

const STATUS: Record<BookingRequestRow['status'], string> = {
  new: 'Mới',
  called: 'Đã gọi',
  confirmed: 'Đã xác nhận',
  cancelled: 'Huỷ',
};

const TITLE = { golf: 'Đơn Golf', restaurant: 'Đơn Nhà Hàng', contact: 'Liên hệ' } as const;
const FILE = { golf: 'don-golf', restaurant: 'don-nha-hang', contact: 'lien-he' } as const;

const VN_OFFSET = 7 * 3600_000;
/** Ngày gửi theo giờ Việt Nam, dạng YYYY-MM-DD (để lọc). */
const vnDay = (iso: string) =>
  new Date(new Date(iso).getTime() + VN_OFFSET).toISOString().slice(0, 10);
/** Ngày giờ gửi dễ đọc: 31/12/2026 16:37. */
const vnDateTime = (iso: string) => {
  const d = new Date(new Date(iso).getTime() + VN_OFFSET).toISOString();
  return `${d.slice(8, 10)}/${d.slice(5, 7)}/${d.slice(0, 4)} ${d.slice(11, 16)}`;
};
const viDate = (ymd: string) => (ymd ? ymd.split('-').reverse().join('/') : '');

function golfSheet(rows: BookingRequestRow[]): [SheetColumn[], Cell[][]] {
  return [
    [
      { header: 'Gửi lúc', width: 17 },
      { header: 'Trạng thái', width: 13 },
      { header: 'Dịch vụ', width: 30 },
      { header: 'Ngày chơi', width: 12 },
      { header: 'Giờ', width: 7 },
      { header: 'Số người', width: 9 },
      { header: 'Thuê gậy', width: 9 },
      { header: 'Tạm tính (đ)', width: 13 },
      { header: 'Khách', width: 24 },
      { header: 'Điện thoại', width: 14 },
      { header: 'Email', width: 28 },
      { header: 'Địa chỉ', width: 30 },
      { header: 'Ghi chú', width: 40 },
    ],
    rows.map((r) => [
      vnDateTime(r.createdAt),
      STATUS[r.status],
      r.serviceName,
      viDate(r.date),
      r.time,
      r.people,
      r.clubRental ? 'Có' : '',
      r.total,
      r.fullName,
      r.phone,
      r.email,
      r.address,
      r.note,
    ]),
  ];
}

function restaurantSheet(rows: BookingRequestRow[]): [SheetColumn[], Cell[][]] {
  return [
    [
      { header: 'Gửi lúc', width: 17 },
      { header: 'Trạng thái', width: 13 },
      { header: 'Ngày đến', width: 12 },
      { header: 'Giờ', width: 7 },
      { header: 'Số khách', width: 9 },
      { header: 'Khách', width: 24 },
      { header: 'Điện thoại', width: 14 },
      { header: 'Email', width: 28 },
      { header: 'Địa chỉ', width: 30 },
      { header: 'Ghi chú', width: 45 },
    ],
    rows.map((r) => [
      vnDateTime(r.createdAt),
      STATUS[r.status],
      viDate(r.date),
      r.time,
      r.people,
      r.fullName,
      r.phone,
      r.email,
      r.address,
      r.note,
    ]),
  ];
}

function contactSheet(rows: AdminLeadRow[]): [SheetColumn[], Cell[][]] {
  return [
    [
      { header: 'Gửi lúc', width: 17 },
      { header: 'Loại', width: 13 },
      { header: 'Trạng thái', width: 12 },
      { header: 'Khách', width: 24 },
      { header: 'Điện thoại', width: 14 },
      { header: 'Email', width: 28 },
      { header: 'Nội dung', width: 70 },
    ],
    rows.map((r) => [
      vnDateTime(r.createdAt),
      LEAD_TYPE_LABEL[r.type] ?? r.type,
      r.handled ? 'Đã xử lý' : 'Chưa xử lý',
      r.name,
      r.phone,
      r.email,
      r.details.length ? r.details.map(([k, v]) => `${k}: ${v}`).join('\n') : r.summary,
    ]),
  ];
}

export async function GET(req: Request) {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: 'Chưa đăng nhập.' }, { status: 401 });

  const params = Object.fromEntries(new URL(req.url).searchParams);
  const parsed = query.safeParse(params);
  if (!parsed.success)
    return NextResponse.json({ error: 'Yêu cầu không hợp lệ.' }, { status: 400 });
  const { kind, from, to } = parsed.data;

  const permission = kind === 'contact' ? 'customer.export' : 'booking.export';
  if (!roleHasPermission(session.role, permission)) {
    return NextResponse.json({ error: 'Không có quyền tải dữ liệu này.' }, { status: 403 });
  }

  const inRange = (iso: string) => {
    const d = vnDay(iso);
    return (!from || d >= from) && (!to || d <= to);
  };

  const [columns, rows] =
    kind === 'contact'
      ? contactSheet((await listLeads(10_000)).filter((r) => inRange(r.createdAt)))
      : kind === 'golf'
        ? golfSheet((await listBookingRequests('golf', 10_000)).filter((r) => inRange(r.createdAt)))
        : restaurantSheet(
            (await listBookingRequests('restaurant', 10_000)).filter((r) => inRange(r.createdAt)),
          );

  const today = vnDay(new Date().toISOString());
  const range = from || to ? `${from ?? 'dau'}_den_${to ?? today}` : today;
  const body = buildXlsx(TITLE[kind], columns, rows);
  return new NextResponse(Buffer.from(body), {
    headers: {
      'Content-Type': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      'Content-Disposition': `attachment; filename="lotus-${FILE[kind]}-${range}.xlsx"`,
      'Cache-Control': 'no-store',
    },
  });
}
