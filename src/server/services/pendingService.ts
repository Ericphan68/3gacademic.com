import 'server-only';

import { prisma } from '@/server/db';
import {
  BOOKING_REQUEST_TYPE,
  bookingKindOf,
  type BookingKind,
} from '@/server/services/bookingRequestService';

/** Số việc đang chờ nhân viên — hiện trên menu Admin và trang Tổng quan. */
export interface PendingCounts {
  /** Yêu cầu đặt lịch còn ở trạng thái "Mới" (cả hai loại). */
  bookings: number;
  /** Trong đó: đặt sân golf. */
  golfBookings: number;
  /** Trong đó: đặt bàn nhà hàng. */
  restaurantBookings: number;
  /** Liên hệ chưa đánh dấu xử lý. */
  messages: number;
}

const NEW_BOOKING = {
  type: BOOKING_REQUEST_TYPE,
  payload: { path: ['status'], equals: 'new' },
};
const OPEN_MESSAGE = { type: { not: BOOKING_REQUEST_TYPE }, handled: false };

const serviceIdOf = (payload: unknown) => (payload as { serviceId?: string } | null)?.serviceId;

/** Đếm yêu cầu "Mới" theo loại (số ít, lọc trong bộ nhớ). */
async function countNewBookings() {
  const rows = await prisma.lead.findMany({ where: NEW_BOOKING, select: { payload: true } });
  const restaurantBookings = rows.filter(
    (r) => bookingKindOf(serviceIdOf(r.payload)) === 'restaurant',
  ).length;
  return {
    bookings: rows.length,
    golfBookings: rows.length - restaurantBookings,
    restaurantBookings,
  };
}

/** null = không đọc được dữ liệu (khác với 0 việc). */
export async function getPendingCounts(): Promise<PendingCounts | null> {
  try {
    const [bookings, messages] = await Promise.all([
      countNewBookings(),
      prisma.lead.count({ where: OPEN_MESSAGE }),
    ]);
    return { ...bookings, messages };
  } catch {
    return null;
  }
}

export interface PendingItem {
  id: string;
  kind: BookingKind | 'message';
  type: string;
  summary: string;
  name: string | null;
  phone: string | null;
  email: string | null;
  createdAt: string;
}

export interface AdminOverview extends PendingCounts {
  /** Lượt đặt có ngày chơi là hôm nay, không tính yêu cầu đã huỷ. */
  today: number;
  /** Tổng yêu cầu + liên hệ nhận trong 30 ngày qua. */
  last30Days: number;
  /** Đơn của hệ thống đặt lịch cũ, chỉ để tra cứu. */
  oldBookings: number;
  items: PendingItem[];
}

export async function getAdminOverview(): Promise<AdminOverview | null> {
  // Ngày hiện tại theo giờ Việt Nam, dạng YYYY-MM-DD (giống ngày khách chọn).
  const todayVN = new Date(Date.now() + 7 * 3600_000).toISOString().slice(0, 10);
  try {
    const [bookings, messages, today, last30Days, oldBookings, items] = await Promise.all([
      countNewBookings(),
      prisma.lead.count({ where: OPEN_MESSAGE }),
      prisma.lead.count({
        where: {
          type: BOOKING_REQUEST_TYPE,
          AND: [{ payload: { path: ['date'], equals: todayVN } }],
          NOT: { payload: { path: ['status'], equals: 'cancelled' } },
        },
      }),
      prisma.lead.count({
        where: { createdAt: { gte: new Date(Date.now() - 30 * 24 * 3600_000) } },
      }),
      prisma.booking.count({ where: { deletedAt: null } }),
      prisma.lead.findMany({
        where: { OR: [NEW_BOOKING, OPEN_MESSAGE] },
        orderBy: { createdAt: 'desc' },
        take: 8,
        select: {
          id: true,
          type: true,
          summary: true,
          name: true,
          phone: true,
          email: true,
          createdAt: true,
          payload: true,
        },
      }),
    ]);
    return {
      ...bookings,
      messages,
      today,
      last30Days,
      oldBookings,
      items: items.map(({ payload, ...r }) => ({
        ...r,
        kind: r.type === BOOKING_REQUEST_TYPE ? bookingKindOf(serviceIdOf(payload)) : 'message',
        createdAt: r.createdAt.toISOString(),
      })),
    };
  } catch {
    return null;
  }
}
