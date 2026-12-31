'use client';

import { useRouter } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { toast } from 'sonner';

import type { Route } from 'next';

import type { PendingCounts } from '@/server/services/pendingService';

const POLL_MS = 60_000;

/**
 * Số khách đang chờ, tự hỏi lại mỗi phút. Có khách mới thì hiện thông báo ở góc
 * và làm mới trang đang mở; số tổng cũng hiện trên tên tab trình duyệt.
 */
export function usePending(initial: PendingCounts | null): PendingCounts {
  const router = useRouter();
  const [counts, setCounts] = useState(initial);
  const [fromServer, setFromServer] = useState(initial);
  // Máy chủ vừa vẽ lại trang (ví dụ sau khi đánh dấu xử lý) → dùng số mới.
  if (initial !== fromServer) {
    setFromServer(initial);
    if (initial) setCounts(initial);
  }

  const latest = useRef(counts);
  useEffect(() => {
    latest.current = counts;
  }, [counts]);

  useEffect(() => {
    const check = async () => {
      const res = await fetch('/api/admin/pending', { cache: 'no-store' }).catch(() => null);
      if (!res?.ok) return;
      const next = (await res.json()) as PendingCounts;
      const before = latest.current;
      setCounts(next);
      if (!before) return;
      const alerts = [
        {
          isNew: next.golfBookings > before.golfBookings,
          title: 'Có Đơn Golf mới',
          href: '/admin/booking-requests',
        },
        {
          isNew: next.restaurantBookings > before.restaurantBookings,
          title: 'Có Đơn Nhà Hàng mới',
          href: '/admin/restaurant-bookings',
        },
        {
          isNew: next.messages > before.messages,
          title: 'Có khách nhắn tin mới',
          href: '/admin/registrations',
        },
      ].filter((a) => a.isNew);
      for (const alert of alerts) {
        toast.info(alert.title, {
          duration: 30_000,
          action: { label: 'Xem', onClick: () => router.push(alert.href as Route) },
        });
      }
      // Chỉ làm mới các trang danh sách — không đụng trang đang soạn thảo.
      const listPages = [
        '/admin',
        '/admin/booking-requests',
        '/admin/restaurant-bookings',
        '/admin/registrations',
      ];
      if (alerts.length && listPages.includes(window.location.pathname)) router.refresh();
    };
    const timer = setInterval(check, POLL_MS);
    return () => clearInterval(timer);
  }, [router]);

  const total = (counts?.bookings ?? 0) + (counts?.messages ?? 0);
  useEffect(() => {
    const apply = () => {
      const title = document.title.replace(/^\(\d+\) /, '');
      const wanted = total ? `(${total}) ${title}` : title;
      if (document.title !== wanted) document.title = wanted;
    };
    apply();
    // Next.js đặt lại tên tab sau khi trang tải xong hoặc chuyển trang → gắn lại số.
    const observer = new MutationObserver(apply);
    observer.observe(document.head, { childList: true, characterData: true, subtree: true });
    return () => observer.disconnect();
  }, [total]);

  return counts ?? { bookings: 0, golfBookings: 0, restaurantBookings: 0, messages: 0 };
}
