import { HomePage, homeMetadata } from '@/features/site-pages/home-page';

/** Dựng lại tối đa mỗi 30 phút để banner/khuyến mãi hết hạn tự ẩn. */
export const revalidate = 1800;

export const metadata = homeMetadata('vi');

export default function Page() {
  return <HomePage lang="vi" />;
}
