import type { Metadata, Viewport } from 'next';

import './fonts.css';
import './globals.css';

import { JsonLd } from '@/components/common/json-ld';
import { Providers } from '@/components/layout/providers';
import { SEO_KEYWORDS, SITE } from '@/constants/site';
import { localBusinessJsonLd } from '@/lib/seo';

/**
 * Phông chữ khai báo trong fonts.css, tệp nằm ở public/fonts:
 *  - Noto Serif Display (serif) cho tiêu đề, Be Vietnam Pro (sans) cho nội dung (giống Vina Seafood).
 *  - Noto Serif/Sans KR cho bản /ko, trình duyệt tự tải khi trang có chữ Hàn.
 * Tải trước vài tệp mà trang nào cũng dùng để chữ hiện đúng ngay từ đầu.
 */
const PRELOAD_FONTS = [
  '/fonts/noto-serif-display/latin.woff2',
  '/fonts/noto-serif-display/vietnamese.woff2',
  '/fonts/be-vietnam-pro/latin-400.woff2',
  '/fonts/be-vietnam-pro/vietnamese-400.woff2',
  '/fonts/be-vietnam-pro/latin-500.woff2',
  '/fonts/be-vietnam-pro/vietnamese-500.woff2',
];

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: `${SITE.name} — ${SITE.heroHeadline}`,
    template: `%s | ${SITE.name}`,
  },
  description: SITE.description,
  keywords: SEO_KEYWORDS,
  applicationName: SITE.name,
  authors: [{ name: SITE.name }],
  creator: SITE.name,
  publisher: SITE.name,
  alternates: { canonical: SITE.url },
  openGraph: {
    type: 'website',
    locale: SITE.locale,
    url: SITE.url,
    siteName: SITE.name,
    title: `${SITE.name} — ${SITE.heroHeadline}`,
    description: SITE.description,
    images: [{ url: SITE.ogImage, width: 1200, height: 630, alt: SITE.name }],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${SITE.name} — ${SITE.heroHeadline}`,
    description: SITE.description,
    images: [SITE.ogImage],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large' },
  },
  formatDetection: { telephone: true, address: true, email: true },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  // Không đặt maximumScale/userScalable=no — người dùng phải luôn zoom được.
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#06141e' },
  ],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="vi" data-theme="light" suppressHydrationWarning className="h-full">
      <head>
        {PRELOAD_FONTS.map((href) => (
          <link
            key={href}
            rel="preload"
            href={href}
            as="font"
            type="font/woff2"
            crossOrigin="anonymous"
          />
        ))}
      </head>
      <body className="flex min-h-full flex-col">
        <JsonLd data={localBusinessJsonLd()} />
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
