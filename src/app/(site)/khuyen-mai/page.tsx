import { ArrowRight } from 'lucide-react';
import Link from 'next/link';

import { PageHero } from '@/components/common/page-hero';
import { Section } from '@/components/common/section';
import { PromoGrid } from '@/components/services/catalog-blocks';
import { Button } from '@/components/ui/button';
import { MEDIA } from '@/constants/media';
import { buildMetadata } from '@/lib/seo';
import { getCatalog } from '@/server/services/serviceCatalogService';

export const metadata = buildMetadata({
  title: 'Khuyến mãi',
  description: 'Chương trình khuyến mãi đang áp dụng tại Lotus Golf: gói bóng tập, ra sân 9 hố, học golf và nhà hàng.',
  path: '/khuyen-mai',
  image: MEDIA.hero.membership,
  keywords: ['khuyến mãi golf', 'ưu đãi sân golf', 'Lotus Golf'],
});

export default async function PromotionsPage() {
  const catalog = await getCatalog();

  return (
    <>
      <PageHero
        eyebrow="Khuyến mãi"
        title="Ưu đãi đang áp dụng"
        description="Nhắc nhân viên chương trình bạn muốn dùng khi được gọi xác nhận hoặc khi thanh toán tại quầy."
        image={MEDIA.hero.membership}
        breadcrumbs={[{ label: 'Khuyến mãi' }]}
        size="sm"
      />
      <Section>
        <PromoGrid promos={catalog.promos} />
        <div className="mt-10 text-center">
          <Button asChild variant="accent" size="lg">
            <Link href="/dat-lich">
              Đặt lịch ngay
              <ArrowRight aria-hidden />
            </Link>
          </Button>
        </div>
      </Section>
    </>
  );
}
