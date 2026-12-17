import { ArrowRight, CheckCircle2 } from 'lucide-react';
import Link from 'next/link';

import { PageHero } from '@/components/common/page-hero';
import { Section, SectionHeader } from '@/components/common/section';
import { ServiceCard } from '@/components/services/catalog-blocks';
import { Button } from '@/components/ui/button';
import { MEDIA } from '@/constants/media';
import { visibleServices } from '@/data/catalog';
import { buildMetadata } from '@/lib/seo';
import { getCatalog } from '@/server/services/serviceCatalogService';
import { getContactSettings } from '@/server/services/settingsService';

export const metadata = buildMetadata({
  title: 'Học golf — Các gói học cùng huấn luyện viên',
  description:
    'Học golf từ con số 0 cùng huấn luyện viên tại Lotus Golf: học nhóm, học và chơi, kèm riêng 1 kèm 1. Đăng ký online, không cần tài khoản.',
  path: '/hoc-golf',
  image: MEDIA.hero.academy,
  keywords: ['học golf', 'học golf cho người mới', 'huấn luyện viên golf', 'Lotus Golf'],
});

const STEPS = [
  'Chọn gói học và gửi đăng ký.',
  'Lotus gọi tư vấn, xếp lịch với huấn luyện viên.',
  'Đến sân — gậy và bóng có sẵn, bạn chỉ cần trang phục thoải mái.',
];

export default async function LearnGolfPage() {
  const [catalog, contact] = await Promise.all([getCatalog(), getContactSettings()]);
  const lessons = visibleServices(catalog, 'lesson');

  return (
    <>
      <PageHero
        eyebrow="Học golf"
        title="Bắt đầu chơi golf cùng huấn luyện viên"
        description="Không cần biết gì trước. Huấn luyện viên hướng dẫn từ cách cầm gậy đến khi bạn tự tin ra sân 9 hố."
        image={MEDIA.hero.academy}
        breadcrumbs={[{ label: 'Học golf' }]}
      />

      <Section>
        <SectionHeader
          eyebrow="Gói học"
          title="Chọn cách học phù hợp"
          description="Gói ghi “Liên hệ” sẽ được tư vấn và báo giá theo trình độ, số buổi. Bấm Tư vấn để nhắn Zalo ngay."
        />
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {lessons.map((service) => (
            <ServiceCard key={service.id} service={service} consultHref={contact.zalo} />
          ))}
        </div>
      </Section>

      <Section tone="surface">
        <div className="mx-auto max-w-2xl text-center">
          <SectionHeader align="center" eyebrow="Đơn giản" title="Đăng ký trong 3 bước" />
          <ol className="space-y-4 text-left">
            {STEPS.map((step, i) => (
              <li key={step} className="flex gap-3">
                <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-[var(--color-accent)]" aria-hidden />
                <span>
                  <strong>Bước {i + 1}.</strong> {step}
                </span>
              </li>
            ))}
          </ol>
          <Button asChild variant="accent" size="lg" className="mt-10">
            <Link href={`/dat-lich?dich-vu=${lessons[0]?.id ?? ''}`}>
              Đăng ký học
              <ArrowRight aria-hidden />
            </Link>
          </Button>
        </div>
      </Section>
    </>
  );
}
