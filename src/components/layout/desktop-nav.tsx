'use client';

import { ChevronDown } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';

import { MAIN_NAV, type MainNavEntry } from '@/constants/navigation';
import { isTranslatedPath, localePath, navText, type SiteLang } from '@/lib/i18n/site';
import { cn } from '@/lib/utils';

/**
 * Menu ngang có dropdown cho các mục con.
 *
 * Điều hướng bằng bàn phím: Tab để chuyển mục, Enter/Space hoặc mũi tên xuống
 * để mở dropdown, Escape để đóng. Dropdown cũng mở khi rê chuột.
 */
export function DesktopNav({
  inverse,
  lang,
  path,
}: {
  inverse: boolean;
  lang: SiteLang;
  path: string;
}) {
  const pathname = usePathname();
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const closeTimer = useRef<number | null>(null);
  const navRef = useRef<HTMLElement>(null);

  // Đóng dropdown khi chuyển trang
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    if (openIndex !== null) setOpenIndex(null);
  }

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpenIndex(null);
    };
    const onPointerDown = (event: PointerEvent) => {
      if (navRef.current && !navRef.current.contains(event.target as Node)) setOpenIndex(null);
    };
    document.addEventListener('keydown', onKeyDown);
    document.addEventListener('pointerdown', onPointerDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('pointerdown', onPointerDown);
    };
  }, []);

  // Mỗi trang chỉ gạch chân MỘT mục: ưu tiên mục trên thanh menu trỏ đúng trang này (vd. Khuyến mãi),
  // nếu không thì nhóm đầu tiên có link con trỏ tới trang (FAQ nằm ở hai nhóm → chỉ gạch nhóm đầu).
  const visibleNav = MAIN_NAV.filter((entry) => lang === 'vi' || isTranslatedPath(entry.href));
  const activeEntry =
    visibleNav.find((entry) => path === entry.href) ??
    visibleNav.find((entry) => entry.children?.some((child) => path.startsWith(child.href)));
  const isActive = (entry: MainNavEntry) => entry === activeEntry;

  const openNow = (index: number) => {
    if (closeTimer.current) window.clearTimeout(closeTimer.current);
    setOpenIndex(index);
  };

  const closeSoon = () => {
    if (closeTimer.current) window.clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(() => setOpenIndex(null), 140);
  };

  return (
    <nav
      ref={navRef}
      aria-label={{ vi: 'Điều hướng chính', en: 'Main navigation', ko: '주요 메뉴' }[lang]}
      className="mr-2 ml-6 hidden min-w-0 flex-1 xl:block 2xl:mr-5 2xl:ml-8"
    >
      <ul className="flex items-center justify-end gap-0.5 2xl:gap-1.5">
        {MAIN_NAV.map((entry, index) => {
          // Bản EN/KO ẩn mục chưa có bản dịch (Kiến thức, tin tức…).
          if (lang !== 'vi' && !isTranslatedPath(entry.href)) return null;
          const active = isActive(entry);
          const open = openIndex === index;
          // Bản EN/KO chỉ hiện mục con đã có bản dịch (tin tức, FAQ… chỉ có tiếng Việt).
          const children =
            lang === 'vi'
              ? entry.children
              : entry.children?.filter((c) => isTranslatedPath(c.href));
          const hasChildren = Boolean(children?.length);
          const label = navText(lang, entry);

          return (
            <li
              key={entry.href}
              className="relative"
              onMouseEnter={() => hasChildren && openNow(index)}
              onMouseLeave={closeSoon}
            >
              <div className="flex items-center">
                <Link
                  href={localePath(lang, entry.href)}
                  aria-current={active ? 'page' : undefined}
                  className={cn(
                    // Chữ to dễ đọc; màn 1280–1535px nhỏ hơn một nấc để 7 mục vừa một hàng.
                    'relative rounded-[var(--radius-sm)] py-2 pl-1.5 text-[16px] font-medium whitespace-nowrap capitalize transition-colors 2xl:pl-2 2xl:text-[17px]',
                    hasChildren ? 'pr-0.5 2xl:pr-1' : 'pr-1.5 2xl:pr-2',
                    inverse
                      ? 'text-white/85 hover:text-white'
                      : active
                        ? 'text-[var(--color-accent)]'
                        : 'text-[var(--color-foreground)] hover:text-[var(--color-accent)]',
                  )}
                >
                  {label}
                  {active ? (
                    <span
                      className={cn(
                        'absolute inset-x-2 -bottom-0.5 h-0.5 rounded-full',
                        inverse ? 'bg-[var(--color-champagne-300)]' : 'bg-[var(--color-accent)]',
                      )}
                      aria-hidden
                    />
                  ) : null}
                </Link>

                {hasChildren ? (
                  <button
                    type="button"
                    aria-label={`${label}: ${{ vi: 'menu con', en: 'submenu', ko: '하위 메뉴' }[lang]}`}
                    aria-expanded={open}
                    onClick={() => setOpenIndex(open ? null : index)}
                    onKeyDown={(event) => {
                      if (event.key === 'ArrowDown') {
                        event.preventDefault();
                        openNow(index);
                      }
                    }}
                    className={cn(
                      'flex cursor-pointer items-center rounded-[var(--radius-sm)] py-2 pr-1.5 pl-0.5 transition-colors',
                      inverse
                        ? 'text-white/70 hover:text-white'
                        : 'text-[var(--color-muted)] hover:text-[var(--color-accent)]',
                    )}
                  >
                    <ChevronDown
                      className={cn(
                        'size-3.5 transition-transform duration-200',
                        open && 'rotate-180',
                      )}
                      aria-hidden
                    />
                  </button>
                ) : null}
              </div>

              {/* Dropdown */}
              {hasChildren && open ? (
                <div
                  className="absolute top-full left-0 z-50 pt-2"
                  onMouseEnter={() => openNow(index)}
                  onMouseLeave={closeSoon}
                >
                  <ul className="w-[19rem] overflow-hidden rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface-raised)] p-2 shadow-[var(--shadow-lift)]">
                    {children?.map((child) => {
                      const childActive = path === child.href;
                      return (
                        <li key={child.href}>
                          <Link
                            href={localePath(lang, child.href)}
                            aria-current={childActive ? 'page' : undefined}
                            onClick={() => setOpenIndex(null)}
                            className={cn(
                              'block rounded-[var(--radius-md)] px-3 py-2.5 transition-colors',
                              childActive
                                ? 'bg-[var(--color-golf-50)] text-[var(--color-accent)]'
                                : 'hover:bg-[var(--color-muted-surface)]',
                            )}
                          >
                            <span className="block text-sm font-medium">
                              {navText(lang, child)}
                            </span>
                            {/* Mô tả chỉ có tiếng Việt */}
                            {child.description && lang === 'vi' ? (
                              <span className="mt-0.5 block text-xs leading-relaxed text-[var(--color-muted)]">
                                {child.description}
                              </span>
                            ) : null}
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              ) : null}
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
