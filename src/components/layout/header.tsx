'use client';

import { CalendarCheck, Moon, Sun } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

import { DesktopNav } from './desktop-nav';
import { Logo } from './logo';
import { MobileNav } from './mobile-nav';

import { Button } from '@/components/ui/button';
import { useHydrated } from '@/hooks/useHydrated';
import { useLocale } from '@/hooks/useLocale';
import { useScrolled } from '@/hooks/useScrollPosition';
import { cn } from '@/lib/utils';
import { useUiStore } from '@/store/useUiStore';

/** Các trang có hero tối toàn màn hình — header khởi đầu ở dạng trong suốt. */
const TRANSPARENT_ROUTES: string[] = []; // trang chủ giờ là banner trượt, header luôn nền đặc

export function Header() {
  const pathname = usePathname();
  const scrolled = useScrolled(24);
  const hydrated = useHydrated();
  const { locale, toggleLocale } = useLocale();

  const theme = useUiStore((state) => state.theme);
  const toggleTheme = useUiStore((state) => state.toggleTheme);

  const allowTransparent = TRANSPARENT_ROUTES.includes(pathname);
  const inverse = allowTransparent && !scrolled;

  return (
    <header
      className={cn(
        'sticky top-0 z-40 transition-all duration-300 ease-[var(--ease-out-soft)]',
        inverse
          ? 'border-b border-transparent bg-transparent'
          : 'border-b border-[var(--color-border)] bg-[var(--color-background)]/92 backdrop-blur-md',
      )}
    >
      <div className="container-lotus flex h-16 items-center gap-4 md:h-[4.5rem]">
        <Logo inverse={inverse} />

        <DesktopNav inverse={inverse} locale={locale} />

        <div className="ml-auto flex shrink-0 items-center gap-1 xl:gap-1.5">
          <button
            type="button"
            onClick={toggleLocale}
            aria-label={`Chuyển ngôn ngữ, hiện tại ${locale === 'vi' ? 'tiếng Việt' : 'tiếng Anh'}`}
            className={cn(
              'hidden h-9 cursor-pointer items-center rounded-full border px-2.5 text-xs font-semibold tracking-wide transition-colors sm:flex',
              inverse
                ? 'border-white/30 text-white hover:bg-white/10'
                : 'border-[var(--color-border-strong)] text-[var(--color-muted)] hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]',
            )}
          >
            <span className={cn(locale === 'vi' && 'text-[var(--color-accent)]', inverse && locale === 'vi' && 'text-[var(--color-champagne-300)]')}>
              VI
            </span>
            <span className="mx-1 opacity-40">/</span>
            <span className={cn(locale === 'en' && 'text-[var(--color-accent)]', inverse && locale === 'en' && 'text-[var(--color-champagne-300)]')}>
              EN
            </span>
          </button>

          <Button
            variant="ghost"
            size="icon-sm"
            aria-label={theme === 'dark' ? 'Chuyển sang giao diện sáng' : 'Chuyển sang giao diện tối'}
            onClick={toggleTheme}
            className={cn('hidden sm:inline-flex', inverse && 'text-white hover:bg-white/10')}
          >
            {hydrated && theme === 'dark' ? <Sun aria-hidden /> : <Moon aria-hidden />}
          </Button>

          {/* Bản tối giản: không có tài khoản khách — chỉ một nút đặt lịch nổi bật. */}
          <Button asChild variant={inverse ? 'gold' : 'accent'} size="sm" className="ml-1">
            <Link href="/dat-lich">
              <CalendarCheck aria-hidden className="hidden sm:block" />
              Đặt lịch
            </Link>
          </Button>

          <MobileNav inverse={inverse} />
        </div>
      </div>
    </header>
  );
}
