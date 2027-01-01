import type { MetadataRoute } from 'next';

import { SITE } from '@/constants/site';
import { isTranslatedPath, localePath, PREFIXED_LANGS } from '@/lib/i18n/site';
import { listPublishedPosts } from '@/server/services/postService';

/** Bản tối giản: chỉ liệt kê các trang đang hiển thị (trang cũ đã ẩn — xem next.config.ts). */
const STATIC_ROUTES: {
  path: string;
  priority: number;
  changeFrequency: MetadataRoute.Sitemap[number]['changeFrequency'];
}[] = [
  { path: '/', priority: 1, changeFrequency: 'weekly' },
  { path: '/choi-golf', priority: 0.95, changeFrequency: 'weekly' },
  { path: '/dat-lich', priority: 0.9, changeFrequency: 'weekly' },
  { path: '/hoc-golf', priority: 0.85, changeFrequency: 'monthly' },
  { path: '/ca-phe', priority: 0.8, changeFrequency: 'weekly' },
  { path: '/nha-hang', priority: 0.85, changeFrequency: 'weekly' },
  { path: '/khuyen-mai', priority: 0.8, changeFrequency: 'weekly' },
  { path: '/contact', priority: 0.7, changeFrequency: 'monthly' },
  { path: '/about', priority: 0.6, changeFrequency: 'monthly' },
  { path: '/thu-vien', priority: 0.6, changeFrequency: 'weekly' },
  { path: '/faq', priority: 0.6, changeFrequency: 'monthly' },
  { path: '/chinh-sach-hop-tac', priority: 0.4, changeFrequency: 'yearly' },
  { path: '/privacy', priority: 0.3, changeFrequency: 'yearly' },
  { path: '/terms', priority: 0.3, changeFrequency: 'yearly' },
];

/** Làm mới mỗi giờ để bài tin tức mới có trong sitemap. */
export const revalidate = 3600;

const abs = (path: string) => `${SITE.url}${path === '/' ? '' : path}`;

/** Trang có bản dịch: thêm /en/…, /ko/… và khai báo hreflang cho cả ba bản. */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const lastModified = new Date();
  // Bài tin tức đã xuất bản (Admin → Tin tức) — Google tìm thấy bài mới nhanh hơn.
  const posts = (await listPublishedPosts()).map((post) => ({
    url: abs(`/thu-vien/${post.slug}`),
    lastModified: post.publishedAt ? new Date(post.publishedAt) : lastModified,
    changeFrequency: 'monthly' as const,
    priority: 0.5,
  }));
  const pages = STATIC_ROUTES.flatMap((route) => {
    const base = { lastModified, changeFrequency: route.changeFrequency, priority: route.priority };
    if (!isTranslatedPath(route.path)) return [{ url: abs(route.path), ...base }];
    const alternates = {
      languages: {
        vi: abs(route.path),
        ...Object.fromEntries(
          PREFIXED_LANGS.map((lang) => [lang, abs(localePath(lang, route.path))]),
        ),
      },
    };
    return [route.path, ...PREFIXED_LANGS.map((lang) => localePath(lang, route.path))].map(
      (path) => ({
        url: abs(path),
        ...base,
        alternates,
      }),
    );
  });
  return [...pages, ...posts];
}
