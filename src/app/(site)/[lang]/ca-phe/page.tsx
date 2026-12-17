import type { Metadata } from 'next';

import { CafePage, cafeMetadata } from '@/features/site-pages/cafe-page';
import type { PrefixedLang } from '@/lib/i18n/site';

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return cafeMetadata((await params).lang as PrefixedLang);
}

export default async function Page({ params }: Props) {
  return <CafePage lang={(await params).lang as PrefixedLang} />;
}
