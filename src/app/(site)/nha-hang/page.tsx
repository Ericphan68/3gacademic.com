import { RestaurantPage, restaurantMetadata } from '@/features/site-pages/restaurant-page';

export const metadata = restaurantMetadata('vi');

export default function Page() {
  return <RestaurantPage lang="vi" />;
}
