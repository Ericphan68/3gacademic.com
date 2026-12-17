import type { Metadata } from 'next';

import { RestaurantPage, restaurantMetadata } from '@/features/site-pages/restaurant-page';
import type { PrefixedLang } from '@/lib/i18n/site';

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return restaurantMetadata((await params).lang as PrefixedLang);
}

export default async function Page({ params }: Props) {
  return <RestaurantPage lang={(await params).lang as PrefixedLang} />;
}
