import type { Metadata } from 'next';

import { PlayPage, playMetadata } from '@/features/site-pages/play-page';
import type { PrefixedLang } from '@/lib/i18n/site';

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return playMetadata((await params).lang as PrefixedLang);
}

export default async function Page({ params }: Props) {
  return <PlayPage lang={(await params).lang as PrefixedLang} />;
}
