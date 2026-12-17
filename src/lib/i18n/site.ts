/**
 * Đa ngôn ngữ cho website công khai.
 *
 * - Tiếng Việt là bản gốc, giữ đường dẫn cũ: /choi-golf
 * - Tiếng Anh, tiếng Hàn có tiền tố: /en/choi-golf, /ko/choi-golf
 *
 * Chỉ những trang đã dịch (TRANSLATED_PATHS) mới có bản /en, /ko; link tới trang
 * chưa dịch (tin tức, chính sách…) vẫn trỏ về bản tiếng Việt.
 */

export const SITE_LANGS = ['vi', 'en', 'ko'] as const;
export type SiteLang = (typeof SITE_LANGS)[number];

/** Ngôn ngữ có tiền tố đường dẫn. */
export const PREFIXED_LANGS = ['en', 'ko'] as const;
export type PrefixedLang = (typeof PREFIXED_LANGS)[number];

export const isPrefixedLang = (value: string): value is PrefixedLang =>
  (PREFIXED_LANGS as readonly string[]).includes(value);

/** Các trang đã có bản tiếng Anh và tiếng Hàn. */
export const TRANSLATED_PATHS = [
  '/',
  '/choi-golf',
  '/hoc-golf',
  '/ca-phe',
  '/nha-hang',
  '/khuyen-mai',
  '/dat-lich',
  '/contact',
  '/about',
];

/** Trang này có bản dịch không (bỏ qua ?query, #anchor). */
export const isTranslatedPath = (href: string) =>
  TRANSLATED_PATHS.includes(href.split(/[?#]/)[0] || '/');

/** Mã ngôn ngữ chuẩn cho thẻ <html lang> và hreflang. */
export const HTML_LANG: Record<SiteLang, string> = { vi: 'vi', en: 'en', ko: 'ko' };

/** Tách ngôn ngữ khỏi pathname: "/en/choi-golf" → { lang: 'en', path: '/choi-golf' }. */
export function splitLangPath(pathname: string): { lang: SiteLang; path: string } {
  const match = pathname.match(/^\/(en|ko)(?=\/|$)(.*)$/);
  if (!match) return { lang: 'vi', path: pathname || '/' };
  return { lang: match[1] as PrefixedLang, path: match[2] || '/' };
}

/**
 * Đường dẫn theo ngôn ngữ. `href` có thể kèm ?query hoặc #anchor.
 * Trang chưa dịch → giữ bản tiếng Việt.
 */
export function localePath(lang: SiteLang, href: string): string {
  if (lang === 'vi' || !href.startsWith('/') || href.startsWith('//')) return href;
  const base = href.split(/[?#]/)[0] || '/';
  if (!TRANSLATED_PATHS.includes(base)) return href;
  return href === '/'
    ? `/${lang}`
    : `/${lang}${href.startsWith('/?') || href.startsWith('/#') ? href.slice(1) : href}`;
}

/** Tên mục menu theo ngôn ngữ (thiếu tiếng Hàn → tiếng Anh). */
export function navText(
  lang: SiteLang,
  item: { label: string; labelEn: string; labelKo?: string },
): string {
  if (lang === 'vi') return item.label;
  if (lang === 'ko') return item.labelKo ?? item.labelEn;
  return item.labelEn;
}

/** Chọn chuỗi theo ngôn ngữ. */
export function pick<T>(lang: SiteLang, values: { vi: T; en: T; ko: T }): T {
  return values[lang];
}
