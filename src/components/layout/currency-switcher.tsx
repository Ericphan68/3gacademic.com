'use client';

import { Check, ChevronDown } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

import { useSiteLang } from '@/hooks/useSiteLang';
import { type Currency, setCurrency, useCurrency } from '@/lib/currency';
import type { SiteLang } from '@/lib/i18n/site';
import { cn } from '@/lib/utils';

const OPTIONS: { code: Currency; symbol: string; name: Record<SiteLang, string> }[] = [
  {
    code: 'VND',
    symbol: '₫',
    name: { vi: 'Việt Nam đồng', en: 'Vietnamese dong', ko: '베트남 동' },
  },
  { code: 'USD', symbol: '$', name: { vi: 'Đô la Mỹ', en: 'US dollar', ko: '미국 달러' } },
];

const T = {
  vi: {
    heading: 'Tiền tệ',
    note: (rate: string) => `Giá USD để tham khảo (1 USD ≈ ${rate}đ). Thanh toán bằng VND.`,
  },
  en: {
    heading: 'Currency',
    note: (rate: string) => `USD prices are approximate (1 USD ≈ ${rate}đ). Payment is in VND.`,
  },
  ko: {
    heading: '통화',
    note: (rate: string) => `USD 가격은 참고용입니다 (1 USD ≈ ${rate}đ). 결제는 VND로 합니다.`,
  },
} satisfies Record<SiteLang, unknown>;

/** Nút chọn tiền VND / USD, đặt cạnh nút ngôn ngữ. */
export function CurrencySwitcher({ rate, inverse = false }: { rate: number; inverse?: boolean }) {
  const { lang } = useSiteLang();
  const currency = useCurrency(lang);
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const t = T[lang];
  const current = OPTIONS.find((o) => o.code === currency) ?? OPTIONS[0]!;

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

  return (
    <div ref={ref} className="relative" data-no-currency>
      <button
        type="button"
        aria-expanded={open}
        aria-controls="currency-menu"
        aria-label={`${t.heading}: ${current.code}`}
        onClick={() => setOpen((v) => !v)}
        className={cn(
          'flex h-9 cursor-pointer items-center gap-1 rounded-full border px-2.5 text-xs font-semibold tracking-wide transition-colors',
          inverse
            ? 'border-white/30 text-white hover:bg-white/10'
            : 'border-[var(--color-border-strong)] text-[var(--color-foreground)] hover:border-[var(--color-accent)]',
        )}
      >
        <span className="text-sm leading-none" aria-hidden>
          {current.symbol}
        </span>
        <span className="hidden sm:inline">{current.code}</span>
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
          id="currency-menu"
          className="absolute top-full right-0 z-50 mt-2 w-60 rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface-raised)] p-2 shadow-[var(--shadow-lift)]"
        >
          <p className="px-2.5 pt-1 pb-2 text-xs font-semibold tracking-wide text-[var(--color-muted)] uppercase">
            {t.heading}
          </p>
          <ul>
            {OPTIONS.map((o) => {
              const active = o.code === currency;
              return (
                <li key={o.code}>
                  <button
                    type="button"
                    aria-pressed={active}
                    onClick={() => {
                      setCurrency(lang, o.code);
                      setOpen(false);
                    }}
                    className={cn(
                      'flex w-full cursor-pointer items-center gap-3 rounded-[var(--radius-md)] px-2.5 py-2 text-left text-sm transition-colors hover:bg-[var(--color-muted-surface)]',
                      active && 'font-semibold text-[var(--color-accent)]',
                    )}
                  >
                    <span className="flex size-6 items-center justify-center rounded-full bg-[var(--color-muted-surface)] text-xs font-semibold">
                      {o.symbol}
                    </span>
                    <span className="flex-1">
                      {o.code}
                      <span className="block text-xs font-normal text-[var(--color-muted)]">
                        {o.name[lang]}
                      </span>
                    </span>
                    {active ? <Check className="size-4" aria-hidden /> : null}
                  </button>
                </li>
              );
            })}
          </ul>
          <p className="mt-1 border-t border-[var(--color-border)] px-2.5 pt-2 text-xs text-[var(--color-muted)]">
            {t.note(new Intl.NumberFormat('vi-VN').format(rate))}
          </p>
        </div>
      ) : null}
    </div>
  );
}
