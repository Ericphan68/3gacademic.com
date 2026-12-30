'use client';

import { ArrowRight, Check, Clock } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';

import { cn } from '@/lib/utils';

/** Giá ra sân của một loại ngày (ngày thường hoặc cuối tuần). */
export interface CourseDayView {
  /** Mã gói, dùng làm neo #id và chọn sẵn trong form đặt lịch. */
  id: string;
  price: string;
  unit: string;
  duration?: string;
  /** Dòng phụ dưới giá, ví dụ "chỉ 262.500đ/người khi đi 4". */
  note?: string;
  bullets: string[];
  href: string;
}

export interface CourseCardView {
  name: string;
  featured?: boolean;
  badge?: string;
  /** Gói chỉ có ngày thường (Golden Hour): mờ đi khi khách chọn cuối tuần. */
  weekdayOnly?: boolean;
  weekday: CourseDayView;
  weekend?: CourseDayView;
}

/** Tách "400.000đ" thành số và chữ "đ" để chữ "đ" nhỏ lại. */
function splitPrice(price: string) {
  const match = price.match(/^(.*\d)\s*(đ)$/);
  return match ? { amount: match[1], currency: match[2] } : { amount: price, currency: '' };
}

/**
 * Bảng giá ra sân: thẻ gói xanh đậm đặt trên nền trắng sen của trang. Nút gạt Thứ 2–6 / Thứ 7–CN đổi giá ngay tại chỗ,
 * thay cho hai thẻ ngày thường và cuối tuần đứng riêng.
 */
export function CoursePriceBoard({
  cards,
  labels,
}: {
  cards: CourseCardView[];
  labels: { dayGroup: string; weekday: string; weekend: string; book: string; weekdayOnly: string };
}) {
  const [weekend, setWeekend] = useState(false);
  const hasToggle = cards.some((card) => card.weekend);

  return (
    <div>
      {hasToggle ? (
        <div
          role="group"
          aria-label={labels.dayGroup}
          className="mb-6 inline-flex rounded-full border border-[var(--color-champagne-300)] bg-white p-1"
        >
          {[false, true].map((isWeekend) => (
            <button
              key={String(isWeekend)}
              type="button"
              aria-pressed={weekend === isWeekend}
              onClick={() => setWeekend(isWeekend)}
              className={cn(
                'rounded-full px-5 py-2 text-[15px] font-medium transition-colors',
                weekend === isWeekend
                  ? 'bg-[var(--color-champagne-300)] text-[var(--color-golf-900)]'
                  : 'text-[var(--color-golf-800)] hover:text-[var(--color-golf-900)]',
              )}
            >
              {isWeekend ? labels.weekend : labels.weekday}
            </button>
          ))}
        </div>
      ) : null}

      <div
        className={cn(
          'grid gap-5 sm:grid-cols-2',
          cards.length === 3 && 'lg:grid-cols-3',
          cards.length >= 4 && 'xl:grid-cols-4',
          cards.length === 1 && 'sm:grid-cols-1',
        )}
      >
        {cards.map((card) => {
          const day = (weekend && card.weekend) || card.weekday;
          const dimmed = weekend && card.weekdayOnly;
          const { amount, currency } = splitPrice(day.price);
          return (
            <article
              key={card.weekday.id}
              id={card.weekday.id}
              className={cn(
                'relative flex scroll-mt-28 flex-col rounded-[var(--radius-xl)] p-7 transition-opacity',
                card.featured
                  ? 'border-2 border-[var(--color-champagne-300)] bg-[var(--color-golf-800)] shadow-[var(--shadow-lift)]'
                  : 'border border-[var(--color-golf-800)] bg-[var(--color-golf-900)] shadow-[var(--shadow-card)]',
                dimmed && 'opacity-60',
              )}
            >
              {card.weekend ? (
                <span id={card.weekend.id} className="absolute -top-28" aria-hidden />
              ) : null}
              <div className="flex min-h-7 flex-wrap items-center justify-between gap-2">
                <h3 className="text-[15px] font-semibold tracking-[0.12em] text-[var(--color-champagne-200)] uppercase">
                  {card.name}
                </h3>
                {dimmed ? (
                  <span className="rounded-full border border-[var(--color-champagne-300)]/60 px-3 py-0.5 text-xs text-[var(--color-champagne-100)]">
                    {labels.weekdayOnly}
                  </span>
                ) : card.badge ? (
                  <span className="rounded-full bg-[var(--color-champagne-300)] px-3 py-0.5 text-xs font-semibold text-[var(--color-golf-900)]">
                    {card.badge}
                  </span>
                ) : null}
              </div>

              <p className="mt-5 leading-none" aria-live="polite" aria-atomic="true">
                <span className="text-5xl font-semibold text-[var(--color-ivory)] tabular-nums md:text-[3.5rem]">
                  {amount}
                </span>
                {currency ? (
                  <span className="ml-1 text-2xl font-semibold text-[var(--color-champagne-300)]">
                    {currency}
                  </span>
                ) : null}
              </p>
              <p className="mt-2 text-sm text-[var(--color-champagne-100)]/75">/ {day.unit}</p>
              {day.note ? (
                <p className="mt-3 text-[15px] font-medium text-[var(--color-champagne-300)]">
                  {day.note}
                </p>
              ) : null}

              <div className="my-6 h-px bg-[var(--color-champagne-300)]/20" />

              <ul className="flex-1 space-y-3 text-[15px] leading-snug text-[var(--color-ivory)]/90">
                {day.duration ? (
                  <li className="flex gap-3">
                    <Clock
                      className="mt-0.5 size-4 shrink-0 text-[var(--color-champagne-300)]"
                      aria-hidden
                    />
                    {day.duration}
                  </li>
                ) : null}
                {day.bullets.map((bullet) => (
                  <li key={bullet} className="flex gap-3">
                    <Check
                      className="mt-0.5 size-4 shrink-0 text-[var(--color-champagne-300)]"
                      aria-hidden
                    />
                    {bullet}
                  </li>
                ))}
              </ul>

              <Link
                href={day.href}
                className={cn(
                  'mt-7 inline-flex h-12 items-center justify-center gap-2 rounded-full text-[15px] font-semibold transition-colors',
                  card.featured
                    ? 'bg-[var(--color-champagne-300)] text-[var(--color-golf-900)] hover:bg-[var(--color-champagne-400)]'
                    : 'border border-[var(--color-champagne-300)]/60 text-[var(--color-ivory)] hover:bg-white/10',
                )}
              >
                {labels.book}
                <ArrowRight className="size-4" aria-hidden />
              </Link>
            </article>
          );
        })}
      </div>
    </div>
  );
}
