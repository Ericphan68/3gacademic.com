'use client';

import { usePathname } from 'next/navigation';

import { splitLangPath, type SiteLang } from '@/lib/i18n/site';

/** Ngôn ngữ của trang hiện tại, suy ra từ đường dẫn (/en/…, /ko/… hoặc tiếng Việt). */
export function useSiteLang(): { lang: SiteLang; path: string } {
  return splitLangPath(usePathname() || '/');
}
