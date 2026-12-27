import type { Metadata } from 'next';

import { HomePage, homeMetadata } from '@/features/site-pages/home-page';
import type { PrefixedLang } from '@/lib/i18n/site';

/** Dựng lại tối đa mỗi 30 phút để banner/khuyến mãi hết hạn tự ẩn. */
export const revalidate = 1800;

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return homeMetadata((await params).lang as PrefixedLang);
}

export default async function Page({ params }: Props) {
  return <HomePage lang={(await params).lang as PrefixedLang} />;
}
