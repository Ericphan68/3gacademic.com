import Image from 'next/image';
import Link from 'next/link';

import { cn } from '@/lib/utils';

export function LotusMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={cn('size-8', className)} aria-hidden>
      <path
        d="M24 6c3.6 4.4 5.4 8.8 5.4 13.2 0 4.4-1.8 8.8-5.4 13.2-3.6-4.4-5.4-8.8-5.4-13.2C18.6 14.8 20.4 10.4 24 6Z"
        fill="currentColor"
        opacity=".95"
      />
      <path
        d="M10.2 14.4c5 1.4 8.6 3.9 10.8 7.4 2.2 3.5 2.9 7.9 2 13.1-5-1.4-8.6-3.9-10.8-7.4-2.2-3.5-2.9-7.9-2-13.1Z"
        fill="currentColor"
        opacity=".6"
      />
      <path
        d="M37.8 14.4c.9 5.2.2 9.6-2 13.1-2.2 3.5-5.8 6-10.8 7.4-.9-5.2-.2-9.6 2-13.1 2.2-3.5 5.8-6 10.8-7.4Z"
        fill="currentColor"
        opacity=".6"
      />
      <path
        d="M8 33.6h32c-2.4 5.4-7.9 8.4-16 8.4S10.4 39 8 33.6Z"
        fill="currentColor"
        opacity=".3"
      />
    </svg>
  );
}

export function Logo({
  inverse = false,
  className,
  href = '/',
}: {
  inverse?: boolean;
  /** Giữ để tương thích chỗ gọi cũ — logo mới chỉ có chữ LOTUS GOLF. */
  compact?: boolean;
  className?: string;
  /** Trang chủ theo ngôn ngữ (/ , /en, /ko). */
  href?: string;
}) {
  return (
    <Link
      href={href}
      aria-label="Lotus Golf"
      className={cn('group flex shrink-0 items-center gap-2.5', className)}
    >
      {/* Khiên Lotus Golf: bản trắng trên nền tối, bản xanh trên nền sáng. */}
      <Image
        src={inverse ? '/images/logo-mark-white.png' : '/images/logo-mark-green.png'}
        alt=""
        width={260}
        height={256}
        priority
        className={cn('h-10 w-auto md:h-11', !inverse && 'dark:hidden')}
      />
      {!inverse ? (
        <Image
          src="/images/logo-mark-white.png"
          alt=""
          width={260}
          height={256}
          className="hidden h-10 w-auto md:h-11 dark:block"
        />
      ) : null}
      <span
        className={cn(
          'font-[family-name:var(--font-display)] text-[16px] font-semibold tracking-[0.08em] whitespace-nowrap sm:text-[19px]',
          inverse ? 'text-white' : 'text-[var(--color-foreground)]',
        )}
      >
        LOTUS GOLF
      </span>
    </Link>
  );
}
