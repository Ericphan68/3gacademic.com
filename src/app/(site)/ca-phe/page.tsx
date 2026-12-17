import { CafePage, cafeMetadata } from '@/features/site-pages/cafe-page';

export const metadata = cafeMetadata('vi');

export default function Page() {
  return <CafePage lang="vi" />;
}
