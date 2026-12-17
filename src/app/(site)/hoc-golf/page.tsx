import { LessonsPage, lessonsMetadata } from '@/features/site-pages/lessons-page';

export const metadata = lessonsMetadata('vi');

export default function Page() {
  return <LessonsPage lang="vi" />;
}
