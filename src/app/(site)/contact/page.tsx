import { ContactPage, contactMetadata } from '@/features/site-pages/contact-page';

export const metadata = contactMetadata('vi');

export default function Page() {
  return <ContactPage lang="vi" />;
}
