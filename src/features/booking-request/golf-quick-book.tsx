'use client';

import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/overlays';
import { type GolfBookingService, ReservationForm } from '@/features/restaurant/reservation-form';
import { type SiteLang, splitLangPath } from '@/lib/i18n/site';

const T = {
  vi: {
    title: (name: string) => `Đặt ${name}`,
    description: 'Chọn ngày giờ, để lại thông tin liên hệ. Lotus Golf gọi lại xác nhận.',
  },
  en: {
    title: (name: string) => `Book: ${name}`,
    description: 'Pick a date and time and leave your details. Lotus Golf will call to confirm.',
  },
  ko: {
    title: (name: string) => `${name} 예약`,
    description:
      '날짜와 시간을 고르고 연락처를 남겨 주세요. Lotus Golf에서 전화로 확정해 드립니다.',
  },
} satisfies Record<SiteLang, unknown>;

/**
 * Bấm nút "Đặt" của một gói golf ở bất kỳ trang nào (link /dat-lich?dich-vu=…) → mở khung đặt
 * ngay tại chỗ, giống khung đặt Combo nhà hàng. Không có JavaScript hoặc gói không có trong
 * danh sách thì link vẫn mở trang Đặt lịch như cũ. Nút "Đặt lịch" chung (không chọn gói) giữ nguyên.
 */
export function GolfQuickBook({
  services,
  hotline,
}: {
  services: Record<SiteLang, GolfBookingService[]>;
  hotline: string;
}) {
  const pathname = usePathname();
  const [open, setOpen] = useState<{ lang: SiteLang; service: GolfBookingService } | null>(null);

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const link = (event.target as Element | null)?.closest?.('a[href]');
      if (!(link instanceof HTMLAnchorElement) || link.target === '_blank') return;
      const url = new URL(link.href, window.location.href);
      if (url.origin !== window.location.origin) return;
      const { lang, path } = splitLangPath(url.pathname);
      if (path !== '/dat-lich') return;
      // Đang ở trang Đặt lịch thì để form của trang xử lý.
      if (splitLangPath(window.location.pathname).path === '/dat-lich') return;
      const service = services[lang].find((s) => s.id === url.searchParams.get('dich-vu'));
      if (!service) return;
      event.preventDefault();
      setOpen({ lang, service });
    };
    // Bắt ở pha capture để chặn trước khi <Link> của Next chuyển trang.
    document.addEventListener('click', onClick, true);
    return () => document.removeEventListener('click', onClick, true);
  }, [services]);

  // Chuyển trang thì đóng khung.
  useEffect(() => setOpen(null), [pathname]);

  const t = T[open?.lang ?? 'vi'];
  return (
    <Dialog open={Boolean(open)} onOpenChange={(v) => (v ? null : setOpen(null))}>
      <DialogContent
        size="lg"
        className="max-sm:top-auto max-sm:bottom-0 max-sm:left-0 max-sm:max-h-[92dvh] max-sm:w-full max-sm:max-w-none max-sm:translate-x-0 max-sm:translate-y-0 max-sm:rounded-b-none max-sm:p-5 max-sm:pb-[max(1.25rem,env(safe-area-inset-bottom))]"
      >
        <DialogHeader>
          <DialogTitle>{open ? t.title(open.service.name) : ''}</DialogTitle>
          <DialogDescription>{t.description}</DialogDescription>
        </DialogHeader>
        {open ? (
          <ReservationForm
            key={open.service.id}
            hotline={hotline}
            lang={open.lang}
            golf={open.service}
            defaultGuests={1}
            bare
            idPrefix="gq"
          />
        ) : null}
      </DialogContent>
    </Dialog>
  );
}
