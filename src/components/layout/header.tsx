'use client';

import { CalendarCheck, Moon, Sun } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

import { CurrencySwitcher } from './currency-switcher';
import { DesktopNav } from './desktop-nav';
import { LanguageSwitcher } from './language-switcher';
import { Logo } from './logo';
import { MobileNav } from './mobile-nav';

import { Button } from '@/components/ui/button';
import { useHydrated } from '@/hooks/useHydrated';
import { useSiteLang } from '@/hooks/useSiteLang';
import { localePath } from '@/lib/i18n/site';
import { useScrolled } from '@/hooks/useScrollPosition';
import { cn } from '@/lib/utils';
import { useUiStore } from '@/store/useUiStore';

/** Các trang có hero tối toàn màn hình — header khởi đầu ở dạng trong suốt. */
const TRANSPARENT_ROUTES: string[] = []; // trang chủ giờ là banner trượt, header luôn nền đặc

export function Header({ usdRate }: { usdRate: number }) {
  const pathname = usePathname();
  const scrolled = useScrolled(24);
  const hydrated = useHydrated();
  const { lang, path } = useSiteLang();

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
      <div className="container-lotus flex h-16 items-center gap-2 sm:gap-4 md:h-[4.5rem]">
        <Logo inverse={inverse} href={localePath(lang, '/')} />

        <DesktopNav inverse={inverse} lang={lang} path={path} />

        <div className="ml-auto flex shrink-0 items-center gap-1 xl:gap-1.5">
          <LanguageSwitcher inverse={inverse} />
          <CurrencySwitcher rate={usdRate} inverse={inverse} />

          <Button
            variant="ghost"
            size="icon-sm"
            aria-label={
              theme === 'dark'
                ? {
                    vi: 'Chuyển sang giao diện sáng',
                    en: 'Switch to light mode',
                    ko: '라이트 모드로 전환',
                  }[lang]
                : {
                    vi: 'Chuyển sang giao diện tối',
                    en: 'Switch to dark mode',
                    ko: '다크 모드로 전환',
                  }[lang]
            }
            onClick={toggleTheme}
            // Màn 1280–1535px: ẩn để menu 8 mục có khoảng thở (vẫn có ở điện thoại và màn lớn).
            className={cn(
              'hidden sm:inline-flex xl:hidden 2xl:inline-flex',
              inverse && 'text-white hover:bg-white/10',
            )}
          >
            {hydrated && theme === 'dark' ? <Sun aria-hidden /> : <Moon aria-hidden />}
          </Button>

          {/* Bản tối giản: không có tài khoản khách — chỉ một nút đặt lịch nổi bật. */}
          <Button asChild variant={inverse ? 'gold' : 'accent'} size="sm" className="ml-1">
            <Link href={localePath(lang, '/dat-lich')}>
              <CalendarCheck aria-hidden className="hidden sm:block" />
              {{ vi: 'Đặt lịch', en: 'Book', ko: '예약' }[lang]}
            </Link>
          </Button>

          <MobileNav inverse={inverse} />
        </div>
      </div>
    </header>
  );
}
