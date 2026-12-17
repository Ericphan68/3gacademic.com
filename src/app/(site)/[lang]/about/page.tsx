import type { Metadata } from 'next';

import { AboutPage, aboutMetadata } from '@/features/site-pages/about-page';
import type { PrefixedLang } from '@/lib/i18n/site';

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return aboutMetadata((await params).lang as PrefixedLang);
}

export default async function Page({ params }: Props) {
  return <AboutPage lang={(await params).lang as PrefixedLang} />;
}
