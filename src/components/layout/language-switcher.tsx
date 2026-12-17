'use client';

import { Check, ChevronDown } from 'lucide-react';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';

import { useSiteLang } from '@/hooks/useSiteLang';
import { isTranslatedPath, localePath, type SiteLang as Locale } from '@/lib/i18n/site';
import { cn } from '@/lib/utils';

const LANGUAGES: { code: Locale; short: string; name: string; flag: string }[] = [
  { code: 'vi', short: 'VI', name: 'Tiếng Việt', flag: '/flags/vn.svg' },
  { code: 'en', short: 'EN', name: 'English', flag: '/flags/gb.svg' },
  { code: 'ko', short: 'KO', name: '한국어', flag: '/flags/kr.svg' },
];

const HEADING: Record<Locale, string> = { vi: 'Ngôn ngữ', en: 'Language', ko: '언어' };

/**
 * Nút chọn ngôn ngữ kiểu cờ + mã (VI / EN / KO), mở bảng chọn.
 * Mỗi ngôn ngữ là một trang riêng (/choi-golf, /en/choi-golf, /ko/choi-golf);
 * trang chưa có bản dịch → chuyển về trang chủ của ngôn ngữ đó.
 */
export function LanguageSwitcher({ inverse = false }: { inverse?: boolean }) {
  const { lang: locale, path } = useSiteLang();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const [hash, setHash] = useState('');
  const current = LANGUAGES.find((l) => l.code === locale) ?? LANGUAGES[0]!;

  useEffect(() => {
    if (!open) return;
    const onPointer = (e: PointerEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('pointerdown', onPointer);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('pointerdown', onPointer);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const hrefFor = (code: Locale) => {
    const target = code === 'vi' || isTranslatedPath(path) ? path : '/';
    return localePath(code, target) + (isTranslatedPath(path) ? hash : '');
  };

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        aria-expanded={open}
        aria-controls="language-menu"
        aria-label={`${HEADING[locale]}: ${current.name}`}
        onClick={() => {
          // Giữ vị trí #neo (ví dụ #dat-ban) khi đổi ngôn ngữ.
          setHash(window.location.hash);
          setOpen((v) => !v);
        }}
        className={cn(
          'flex h-9 cursor-pointer items-center gap-1.5 rounded-full border px-2 text-xs font-semibold tracking-wide transition-colors sm:px-2.5',
          inverse
            ? 'border-white/30 text-white hover:bg-white/10'
            : 'border-[var(--color-border-strong)] text-[var(--color-foreground)] hover:border-[var(--color-accent)]',
        )}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={current.flag}
          alt=""
          width={20}
          height={14}
          className="h-3.5 w-5 rounded-[2px] object-cover shadow-[0_0_0_1px_rgba(0,0,0,0.08)]"
        />
        <span className="hidden sm:inline">{current.short}</span>
        <ChevronDown
          className={cn(
            'hidden size-3.5 opacity-60 transition-transform sm:block',
            open && 'rotate-180',
          )}
          aria-hidden
        />
      </button>

      {open ? (
        <div
          id="language-menu"
          className="absolute top-full right-0 z-50 mt-2 w-48 rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface-raised)] p-2 shadow-[var(--shadow-lift)]"
        >
          <p className="px-2.5 pt-1 pb-2 text-xs font-semibold tracking-wide text-[var(--color-muted)] uppercase">
            {HEADING[locale]}
          </p>
          <ul>
            {LANGUAGES.map((lang) => {
              const active = lang.code === locale;
              return (
                <li key={lang.code}>
                  <Link
                    href={hrefFor(lang.code)}
                    hrefLang={lang.code}
                    lang={lang.code}
                    aria-current={active ? 'true' : undefined}
                    onClick={() => setOpen(false)}
                    className={cn(
                      'flex w-full cursor-pointer items-center gap-3 rounded-[var(--radius-md)] px-2.5 py-2 text-left text-sm transition-colors hover:bg-[var(--color-muted-surface)]',
                      active && 'font-semibold text-[var(--color-accent)]',
                    )}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={lang.flag}
                      alt=""
                      width={22}
                      height={15}
                      className="h-[15px] w-[22px] rounded-[2px] object-cover shadow-[0_0_0_1px_rgba(0,0,0,0.08)]"
                    />
                    <span className="flex-1">{lang.name}</span>
                    {active ? <Check className="size-4" aria-hidden /> : null}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      ) : null}
    </div>
  );
}
