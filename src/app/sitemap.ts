import type { MetadataRoute } from 'next';

import { SITE } from '@/constants/site';

/** Bản tối giản: chỉ liệt kê các trang đang hiển thị (trang cũ đã ẩn — xem next.config.ts). */
const STATIC_ROUTES: { path: string; priority: number; changeFrequency: MetadataRoute.Sitemap[number]['changeFrequency'] }[] = [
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
  { path: '/privacy', priority: 0.3, changeFrequency: 'yearly' },
  { path: '/terms', priority: 0.3, changeFrequency: 'yearly' },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return STATIC_ROUTES.map((route) => ({
    url: `${SITE.url}${route.path === '/' ? '' : route.path}`,
    lastModified,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}
