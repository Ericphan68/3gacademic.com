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
  size = 'md',
}: {
  /** Nền tối: chữ LOTUS GOLF màu trắng. */
  inverse?: boolean;
  /** Giữ để tương thích chỗ gọi cũ. */
  compact?: boolean;
  className?: string;
  /** Trang chủ theo ngôn ngữ (/ , /en, /ko). */
  href?: string;
  /** md: thanh menu; lg: chân trang. */
  size?: 'md' | 'lg';
}) {
  /*
   * Logo gốc: khiên nền xanh, chữ L + hoa sen + cờ màu trắng; bên ngoài khiên trong suốt.
   * Chữ LOTUS GOLF bên dưới: xanh logo trên nền sáng, trắng trên nền tối.
   */
  const dims = size === 'lg' ? { width: 110, height: 96 } : { width: 74, height: 64 };
  const imgClass = cn('w-auto', size === 'lg' ? 'h-24' : 'h-14 md:h-16');
  return (
    <Link
      href={href}
      aria-label="Lotus Golf"
      className={cn('flex shrink-0 items-center', className)}
    >
      <Image
        src={inverse ? '/images/logo-full-white.png' : '/images/logo-full-green.png'}
        alt=""
        {...dims}
        priority={size === 'md'}
        className={cn(imgClass, !inverse && 'dark:hidden')}
      />
      {!inverse ? (
        <Image
          src="/images/logo-full-white.png"
          alt=""
          {...dims}
          className={cn(imgClass, 'hidden dark:block')}
        />
      ) : null}
    </Link>
  );
}
