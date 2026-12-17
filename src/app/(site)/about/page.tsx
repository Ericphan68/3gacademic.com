import { AboutPage, aboutMetadata } from '@/features/site-pages/about-page';

export const metadata = aboutMetadata('vi');

export default function Page() {
  return <AboutPage lang="vi" />;
}
