'use client';

import { useSiteLang } from '@/hooks/useSiteLang';

const TEXT = {
  vi: 'Bỏ qua điều hướng, tới nội dung chính',
  en: 'Skip to main content',
  ko: '본문으로 바로가기',
};

/** Link ẩn cho bàn phím / trình đọc màn hình: nhảy thẳng tới nội dung chính. */
export function SkipLink() {
  const { lang } = useSiteLang();
  return (
    <a
      href="#main-content"
      className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-[var(--radius-md)] focus:bg-[var(--color-navy-800)] focus:px-4 focus:py-2.5 focus:text-sm focus:text-white"
    >
      {TEXT[lang]}
    </a>
  );
}
