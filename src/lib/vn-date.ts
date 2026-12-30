import { TIME_SLOTS } from '@/data/catalog';

/**
 * Ngày giờ theo giờ Việt Nam cho các form đặt lịch (khớp với API kiểm tra ngày).
 * Dùng được ở cả client lẫn server.
 */

/** "Bây giờ" theo giờ Việt Nam, đọc bằng các hàm getUTC*. */
export const nowVN = () => new Date(Date.now() + 7 * 3600_000);
export const isoDate = (d: Date) => d.toISOString().slice(0, 10);

/** `count` ngày tới, tính từ hôm nay (giờ Việt Nam), dạng YYYY-MM-DD. */
export function nextDays(count: number): string[] {
  const start = nowVN();
  return Array.from({ length: count }, (_, i) =>
    isoDate(new Date(start.getTime() + i * 86_400_000)),
  );
}

/** Khung giờ còn đặt được: hôm nay thì phải sau giờ hiện tại ít nhất 30 phút. */
export function availableSlots(date: string, slots: string[] = TIME_SLOTS): string[] {
  const now = nowVN();
  if (date !== isoDate(now)) return slots;
  const minutesNow = now.getUTCHours() * 60 + now.getUTCMinutes() + 30;
  return slots.filter((slot) => {
    const [h, m] = slot.split(':').map(Number);
    return h! * 60 + m! >= minutesNow;
  });
}

export type SlotPeriod = 'morning' | 'afternoon' | 'evening';

export const slotPeriod = (slot: string): SlotPeriod => {
  const h = Number(slot.slice(0, 2));
  return h < 12 ? 'morning' : h < 18 ? 'afternoon' : 'evening';
};
