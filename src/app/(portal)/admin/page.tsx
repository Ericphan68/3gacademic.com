import {
  BellRing,
  CalendarCheck,
  CalendarDays,
  Inbox,
  MessageCircle,
  Phone,
  Utensils,
} from 'lucide-react';
import Link from 'next/link';

import { StatTile } from '@/components/common/stat-tile';
import { PortalHeader } from '@/components/dashboard/portal-shell';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { EmptyState } from '@/components/ui/states';
import { LEAD_TYPE_LABEL } from '@/lib/lead-details';
import { getAdminOverview } from '@/server/services/pendingService';
import { getTelegramStatus } from '@/server/services/telegramService';

export const dynamic = 'force-dynamic';

const fmtTime = (iso: string) =>
  new Date(iso).toLocaleString('vi-VN', {
    timeZone: 'Asia/Ho_Chi_Minh',
    dateStyle: 'short',
    timeStyle: 'short',
  });

export default async function AdminOverviewPage() {
  const [overview, telegram] = await Promise.all([getAdminOverview(), getTelegramStatus()]);

  return (
    <div>
      <PortalHeader
        title="Tổng quan"
        description="Khách đặt lịch và nhắn tin qua website đang chờ bạn trả lời."
      />

      {telegram.connected ? null : (
        <Link
          href="/admin/settings#telegram"
          className="mb-6 flex items-center gap-3 rounded-[var(--radius-lg)] border border-[var(--color-champagne-200)] bg-[var(--color-champagne-50)] p-4 text-sm hover:underline"
        >
          <BellRing className="size-5 shrink-0 text-[var(--color-accent)]" aria-hidden />
          Chưa kết nối Telegram. Bấm vào đây để nhận tin báo ngay khi có khách mới.
        </Link>
      )}

      {overview === null ? (
        <EmptyState
          title="Chưa tải được số liệu"
          description="Không đọc được dữ liệu lúc này. Vui lòng tải lại trang sau ít phút."
          icon={Inbox}
        />
      ) : (
        <>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-5">
            <Link href="/admin/booking-requests">
              <StatTile
                value={overview.golfBookings}
                label="Đơn Golf mới"
                hint="Cần gọi xác nhận"
                tone={overview.golfBookings ? 'gold' : 'default'}
                icon={<CalendarCheck className="size-5" aria-hidden />}
              />
            </Link>
            <Link href="/admin/restaurant-bookings">
              <StatTile
                value={overview.restaurantBookings}
                label="Đơn Nhà Hàng mới"
                hint="Cần gọi xác nhận"
                tone={overview.restaurantBookings ? 'gold' : 'default'}
                icon={<Utensils className="size-5" aria-hidden />}
              />
            </Link>
            <Link href="/admin/registrations">
              <StatTile
                value={overview.messages}
                label="Tin nhắn chưa xử lý"
                hint="Cần trả lời khách"
                tone={overview.messages ? 'gold' : 'default'}
                icon={<MessageCircle className="size-5" aria-hidden />}
              />
            </Link>
            <StatTile
              value={overview.today}
              label="Lượt đặt cho hôm nay"
              hint="Không tính yêu cầu đã huỷ"
              icon={<CalendarDays className="size-5" aria-hidden />}
            />
            <StatTile
              value={overview.last30Days}
              label="Khách gửi trong 30 ngày"
              hint="Gồm đặt lịch và tin nhắn"
              icon={<Inbox className="size-5" aria-hidden />}
            />
          </div>

          <h2 className="mt-10 text-xl">Cần xử lý</h2>
          {overview.items.length === 0 ? (
            <EmptyState
              className="mt-4"
              title="Đã xử lý hết"
              description="Khách mới sẽ hiện ở đây."
              icon={CalendarCheck}
            />
          ) : (
            <ul className="mt-4 space-y-3">
              {overview.items.map((item) => (
                <li
                  key={item.id}
                  className="flex flex-wrap items-center justify-between gap-3 rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface-raised)] p-4"
                >
                  <div className="min-w-0">
                    <div className="mb-1 flex items-center gap-2">
                      <Badge variant={item.kind === 'message' ? 'neutral' : 'accent'} size="sm">
                        {item.kind === 'golf'
                          ? 'Đơn Golf'
                          : item.kind === 'restaurant'
                            ? 'Đơn Nhà Hàng'
                            : (LEAD_TYPE_LABEL[item.type] ?? item.type)}
                      </Badge>
                      <span className="text-xs text-[var(--color-muted)]">
                        {fmtTime(item.createdAt)}
                      </span>
                    </div>
                    <p className="text-sm font-medium break-words">{item.summary}</p>
                    <p className="mt-1 flex flex-wrap items-center gap-x-3 text-xs text-[var(--color-muted)]">
                      {item.kind !== 'message' && item.name ? <span>{item.name}</span> : null}
                      {item.phone ? (
                        <a
                          href={`tel:${item.phone}`}
                          className="inline-flex items-center gap-1 font-medium text-[var(--color-accent)] hover:underline"
                        >
                          <Phone className="size-3.5" aria-hidden />
                          {item.phone}
                        </a>
                      ) : null}
                      {item.email ? <span className="break-all">{item.email}</span> : null}
                    </p>
                  </div>
                  <Button asChild variant="outline" size="sm">
                    <Link
                      href={
                        item.kind === 'golf'
                          ? '/admin/booking-requests'
                          : item.kind === 'restaurant'
                            ? '/admin/restaurant-bookings'
                            : '/admin/registrations'
                      }
                    >
                      Mở
                    </Link>
                  </Button>
                </li>
              ))}
            </ul>
          )}

          {overview.oldBookings ? (
            <p className="mt-8 text-sm text-[var(--color-muted)]">
              Còn {overview.oldBookings} đơn từ hệ thống đặt lịch cũ.{' '}
              <Link href="/admin/bookings" className="text-[var(--color-accent)] underline">
                Xem đơn cũ
              </Link>
            </p>
          ) : null}
        </>
      )}
    </div>
  );
}
