import { PageHero } from '@/components/common/page-hero';
import { Section } from '@/components/common/section';
import { MEDIA } from '@/constants/media';
import { BookingRequestForm } from '@/features/booking-request/booking-request-form';
import { buildMetadata } from '@/lib/seo';
import { getCatalog } from '@/server/services/serviceCatalogService';
import { getContactSettings } from '@/server/services/settingsService';

export const metadata = buildMetadata({
  title: 'Đặt lịch',
  description:
    'Đặt lịch tập bóng, ra sân 9 hố, học golf hoặc đặt bàn nhà hàng tại Lotus Golf. Xem giá ngay, không cần tài khoản, thanh toán tại quầy.',
  path: '/dat-lich',
  image: MEDIA.hero.home,
  keywords: ['đặt lịch golf', 'đặt sân golf 9 hố', 'Lotus Golf'],
});

export default async function BookingRequestPage({
  searchParams,
}: {
  searchParams: Promise<{ 'dich-vu'?: string | string[] }>;
}) {
  const [catalog, contact, params] = await Promise.all([getCatalog(), getContactSettings(), searchParams]);
  const initial = typeof params['dich-vu'] === 'string' ? params['dich-vu'] : undefined;

  return (
    <>
      <PageHero
        eyebrow="Đặt lịch"
        title="Đặt lịch trong một phút"
        description="Chọn dịch vụ, ngày giờ và để lại số điện thoại. Lotus Golf gọi xác nhận — bạn thanh toán tại quầy."
        image={MEDIA.hero.home}
        breadcrumbs={[{ label: 'Đặt lịch' }]}
        size="sm"
      />
      <Section>
        <BookingRequestForm catalog={catalog} initialServiceId={initial} hotline={contact.hotline} />
      </Section>
    </>
  );
}
