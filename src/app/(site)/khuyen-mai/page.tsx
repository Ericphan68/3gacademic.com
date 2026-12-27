import { OffersPage, offersMetadata } from '@/features/site-pages/offers-page';

/** Dựng lại tối đa mỗi 30 phút để banner/khuyến mãi hết hạn tự ẩn. */
export const revalidate = 1800;

export const metadata = offersMetadata('vi');

export default function Page() {
  return <OffersPage lang="vi" />;
}
