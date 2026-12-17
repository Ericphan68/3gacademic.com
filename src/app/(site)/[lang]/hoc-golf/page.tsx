import type { Metadata } from 'next';

import { LessonsPage, lessonsMetadata } from '@/features/site-pages/lessons-page';
import type { PrefixedLang } from '@/lib/i18n/site';

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return lessonsMetadata((await params).lang as PrefixedLang);
}

export default async function Page({ params }: Props) {
  return <LessonsPage lang={(await params).lang as PrefixedLang} />;
}
