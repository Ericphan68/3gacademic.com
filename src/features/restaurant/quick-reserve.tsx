'use client';

import { useState } from 'react';

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/overlays';
import type { SiteLang } from '@/lib/i18n/site';

import { ReservationForm, type ReserveItem } from './reservation-form';

const T = {
  vi: {
    title: 'Đặt bàn',
    titleItem: (name: string) => `Đặt ${name}`,
    description: 'Chọn ngày giờ, để lại tên và số điện thoại. Nhà hàng gọi lại xác nhận.',
  },
  en: {
    title: 'Reserve a table',
    titleItem: (name: string) => `Reserve: ${name}`,
    description: 'Pick a date and time and leave your name and phone. We will call to confirm.',
  },
  ko: {
    title: '테이블 예약',
    titleItem: (name: string) => `${name} 예약`,
    description:
      '날짜와 시간을 고르고 성함과 연락처를 남겨 주세요. 레스토랑에서 전화로 확정해 드립니다.',
  },
} satisfies Record<SiteLang, unknown>;

/**
 * Nút đặt bàn mở khung đặt ngay tại chỗ (điện thoại: trượt lên từ dưới; máy tính: hộp giữa màn hình),
 * khách không phải kéo xuống cuối trang. `item` = combo / thực đơn tiệc đã chọn, ghi sẵn vào yêu cầu.
 * `children` là nút bấm (một phần tử duy nhất).
 */
export function QuickReserve({
  children,
  hotline,
  lang = 'vi',
  item,
  defaultGuests,
}: {
  children: React.ReactElement;
  hotline: string;
  lang?: SiteLang;
  item?: ReserveItem;
  defaultGuests?: number;
}) {
  const t = T[lang];
  const [open, setOpen] = useState(false);
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent
        size="lg"
        className="max-sm:top-auto max-sm:bottom-0 max-sm:left-0 max-sm:max-h-[92dvh] max-sm:w-full max-sm:max-w-none max-sm:translate-x-0 max-sm:translate-y-0 max-sm:rounded-b-none max-sm:p-5 max-sm:pb-[max(1.25rem,env(safe-area-inset-bottom))]"
      >
        <DialogHeader>
          <DialogTitle>{item ? t.titleItem(item.name) : t.title}</DialogTitle>
          <DialogDescription>{t.description}</DialogDescription>
        </DialogHeader>
        {/* Chỉ dựng form khi mở → mỗi lần mở là một form mới, id không trùng form cuối trang. */}
        {open ? (
          <ReservationForm
            hotline={hotline}
            lang={lang}
            item={item}
            defaultGuests={defaultGuests}
            bare
            idPrefix="qr"
          />
        ) : null}
      </DialogContent>
    </Dialog>
  );
}
