import type { Metadata } from 'next';

import { OffersPage, offersMetadata } from '@/features/site-pages/offers-page';
import type { PrefixedLang } from '@/lib/i18n/site';

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return offersMetadata((await params).lang as PrefixedLang);
}

export default async function Page({ params }: Props) {
  return <OffersPage lang={(await params).lang as PrefixedLang} />;
}
