/**
 * Dịch nội dung lấy từ Admin/mặc định (gói dịch vụ, thực đơn, banner…) theo
 * từ điển câu tiếng Việt → EN/KO. Câu chưa có bản dịch (ví dụ Admin vừa sửa)
 * được giữ nguyên tiếng Việt, không bao giờ để trống.
 */

import type { Catalog, MenuItem } from '@/data/catalog';
import type { HomeBanners } from '@/data/home-banners';
import { CAFE_PHRASES } from '@/data/menu-i18n/cafe';
import { CATALOG_PHRASES } from '@/data/menu-i18n/catalog';
import { RESTAURANT_PART1 } from '@/data/menu-i18n/restaurant-part1';
import { RESTAURANT_PART2 } from '@/data/menu-i18n/restaurant-part2';
import type { PhraseMap } from '@/data/menu-i18n/types';
import { localePath, type SiteLang } from '@/lib/i18n/site';

const normalize = (text: string) => text.normalize('NFC').replace(/\s+/g, ' ').trim();

const PHRASES: Map<string, { en: string; ko: string }> = (() => {
  const map = new Map<string, { en: string; ko: string }>();
  const all: PhraseMap[] = [CATALOG_PHRASES, CAFE_PHRASES, RESTAURANT_PART1, RESTAURANT_PART2];
  for (const dict of all) for (const [vi, t] of Object.entries(dict)) map.set(normalize(vi), t);
  return map;
})();

/** Dịch một câu; không có bản dịch → trả lại nguyên văn. */
export function tr(lang: SiteLang, text: string): string;
export function tr(lang: SiteLang, text: string | undefined): string | undefined;
export function tr(lang: SiteLang, text: string | undefined): string | undefined {
  if (lang === 'vi' || !text) return text;
  return PHRASES.get(normalize(text))?.[lang] ?? text;
}

/** Giá dạng chữ trong thực đơn ("390.000đ / kg", "Theo thời giá"…). */
function trPriceLabel(lang: SiteLang, label: string | undefined): string | undefined {
  if (lang === 'vi' || !label) return label;
  const exact = PHRASES.get(normalize(label));
  if (exact) return exact[lang];
  return label
    .replace(/\d{1,3}(?:\.\d{3})+(?=đ)/g, (n) => n.replace(/\./g, ','))
    .replace(/\/\s*con\b/g, lang === 'en' ? '/ each' : '/ 마리')
    .replace(/Theo thời giá/g, lang === 'en' ? 'Market price' : '시가');
}

function localizeMenu(lang: SiteLang, menu: MenuItem[]): MenuItem[] {
  return menu.map((item) => ({
    ...item,
    name: tr(lang, item.name),
    category: tr(lang, item.category),
    description: tr(lang, item.description),
    unit: tr(lang, item.unit),
    priceLabel: trPriceLabel(lang, item.priceLabel),
  }));
}

/** Bản sao của catalog với mọi chữ hiển thị đã dịch sang `lang`. */
export function localizeCatalog(catalog: Catalog, lang: SiteLang): Catalog {
  if (lang === 'vi') return catalog;
  return {
    ...catalog,
    services: catalog.services.map((s) => ({
      ...s,
      name: tr(lang, s.name),
      unit: tr(lang, s.unit),
      description: tr(lang, s.description),
      duration: tr(lang, s.duration),
    })),
    clubRental: {
      ...catalog.clubRental,
      unit: tr(lang, catalog.clubRental.unit),
      description: tr(lang, catalog.clubRental.description),
    },
    cafe: { intro: tr(lang, catalog.cafe.intro), menu: localizeMenu(lang, catalog.cafe.menu) },
    restaurant: {
      intro: tr(lang, catalog.restaurant.intro),
      menu: localizeMenu(lang, catalog.restaurant.menu),
    },
    promos: catalog.promos.map((p) => ({
      ...p,
      title: tr(lang, p.title),
      description: tr(lang, p.description),
      period: tr(lang, p.period),
    })),
  };
}

/** Banner trang chủ đã dịch (chữ trên banner). */
export function localizeBanners(banners: HomeBanners, lang: SiteLang): HomeBanners {
  if (lang === 'vi') return banners;
  return {
    slides: banners.slides.map((s) => ({
      ...s,
      title: tr(lang, s.title),
      subtitle: tr(lang, s.subtitle),
      buttonText: tr(lang, s.buttonText),
      link: localePath(lang, s.link),
    })),
    tiles: banners.tiles.map((t) => ({
      ...t,
      title: tr(lang, t.title),
      label: tr(lang, t.label),
      link: localePath(lang, t.link),
    })),
  };
}

/** Giá: 0 → "Liên hệ" / "Contact us" / "문의". */
export function priceTextFor(lang: SiteLang, price: number): string {
  if (!price) return { vi: 'Liên hệ', en: 'Contact us', ko: '문의' }[lang];
  return lang === 'vi'
    ? `${new Intl.NumberFormat('vi-VN').format(price)}đ`
    : `${new Intl.NumberFormat('en-US').format(price)}đ`;
}

export function menuPriceTextFor(
  lang: SiteLang,
  item: Pick<MenuItem, 'price' | 'priceLabel'>,
): string {
  return item.priceLabel?.trim() || priceTextFor(lang, item.price);
}
