import type { Metadata, Viewport } from 'next';
import { Be_Vietnam_Pro, Noto_Sans_KR, Noto_Serif_KR, Playfair_Display } from 'next/font/google';

import './globals.css';

import { JsonLd } from '@/components/common/json-ld';
import { Providers } from '@/components/layout/providers';
import { SEO_KEYWORDS, SITE } from '@/constants/site';
import { localBusinessJsonLd } from '@/lib/seo';

/**
 * Hai font chính:
 *  - Playfair Display (serif) cho tiêu đề — cảm giác sang trọng.
 *  - Be Vietnam Pro (sans) cho nội dung — hỗ trợ đầy đủ dấu tiếng Việt.
 * Cả hai đều có subset `vietnamese`.
 */
const playfair = Playfair_Display({
  variable: '--font-playfair',
  subsets: ['latin', 'latin-ext', 'vietnamese'],
  weight: ['400', '500', '600', '700'],
  display: 'swap',
});

const beVietnam = Be_Vietnam_Pro({
  variable: '--font-be-vietnam',
  subsets: ['latin', 'latin-ext', 'vietnamese'],
  weight: ['300', '400', '500', '600', '700'],
  display: 'swap',
});

/**
 * Font tiếng Hàn cho bản /ko — đứng sau font Latin trong CSS, nên trình duyệt
 * chỉ tải phần chữ Hàn khi trang thật sự có chữ Hàn (không preload).
 */
const notoSerifKr = Noto_Serif_KR({
  variable: '--font-noto-serif-kr',
  weight: ['500', '600', '700'],
  display: 'swap',
  preload: false,
});

const notoSansKr = Noto_Sans_KR({
  variable: '--font-noto-sans-kr',
  weight: ['400', '500', '700'],
  display: 'swap',
  preload: false,
});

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
    <html
      lang="vi"
      data-theme="light"
      suppressHydrationWarning
      className={`${playfair.variable} ${beVietnam.variable} ${notoSerifKr.variable} ${notoSansKr.variable} h-full`}
    >
      <body className="flex min-h-full flex-col">
        <JsonLd data={localBusinessJsonLd()} />
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
