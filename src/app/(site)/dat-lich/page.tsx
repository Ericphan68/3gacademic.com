import {
  BookingPage,
  bookingMetadata,
  type BookingSearchParams,
} from '@/features/site-pages/booking-page';

export const metadata = bookingMetadata('vi');

export default function Page({ searchParams }: { searchParams: BookingSearchParams }) {
  return <BookingPage lang="vi" searchParams={searchParams} />;
}
