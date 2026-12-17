import { notFound } from 'next/navigation';

import { isPrefixedLang, PREFIXED_LANGS } from '@/lib/i18n/site';

/**
 * Bản tiếng Anh (/en/…) và tiếng Hàn (/ko/…). Bản tiếng Việt giữ đường dẫn gốc.
 * Chỉ dựng sẵn hai ngôn ngữ này; mọi giá trị khác → 404.
 */
export const dynamicParams = false;

export function generateStaticParams() {
  return PREFIXED_LANGS.map((lang) => ({ lang }));
}

export default async function LangLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isPrefixedLang(lang)) notFound();
  // lang trên khung nội dung → trình duyệt, máy đọc màn hình và CSS :lang() biết ngay từ HTML.
  return <div lang={lang}>{children}</div>;
}
