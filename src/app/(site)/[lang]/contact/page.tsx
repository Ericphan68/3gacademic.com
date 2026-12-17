import type { Metadata } from 'next';

import { ContactPage, contactMetadata } from '@/features/site-pages/contact-page';
import type { PrefixedLang } from '@/lib/i18n/site';

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return contactMetadata((await params).lang as PrefixedLang);
}

export default async function Page({ params }: Props) {
  return <ContactPage lang={(await params).lang as PrefixedLang} />;
}
