import { HomePage, homeMetadata } from '@/features/site-pages/home-page';

export const metadata = homeMetadata('vi');

export default function Page() {
  return <HomePage lang="vi" />;
}
