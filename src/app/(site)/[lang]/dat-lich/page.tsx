import type { Metadata } from 'next';

import {
  BookingPage,
  bookingMetadata,
  type BookingSearchParams,
} from '@/features/site-pages/booking-page';
import type { PrefixedLang } from '@/lib/i18n/site';

type Props = { params: Promise<{ lang: string }>; searchParams: BookingSearchParams };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return bookingMetadata((await params).lang as PrefixedLang);
}

export default async function Page({ params, searchParams }: Props) {
  return <BookingPage lang={(await params).lang as PrefixedLang} searchParams={searchParams} />;
}
