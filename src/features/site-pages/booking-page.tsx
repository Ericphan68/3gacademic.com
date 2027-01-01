import type { Metadata } from 'next';

import { PageHero } from '@/components/common/page-hero';
import { Section } from '@/components/common/section';
import { MEDIA } from '@/constants/media';
import { BookingRequestForm } from '@/features/booking-request/booking-request-form';
import type { SiteLang } from '@/lib/i18n/site';
import { localizeCatalog } from '@/lib/i18n/translate-catalog';
import { buildMetadata } from '@/lib/seo';
import { getCatalog } from '@/server/services/serviceCatalogService';
import { getContactSettings } from '@/server/services/settingsService';

const T = {
  vi: {
    metaTitle: 'Đặt lịch chơi golf, học golf & đặt bàn',
    metaDescription:
      'Đặt lịch tập bóng, ra sân 9 hố, học golf hoặc đặt bàn nhà hàng tại Lotus Golf. Xem giá ngay, không cần tài khoản, thanh toán tại quầy.',
    keywords: ['đặt lịch golf', 'đặt sân golf 9 hố', 'Lotus Golf'],
    eyebrow: 'Đặt lịch',
    title: 'Đặt lịch trong một phút',
    description:
      'Chọn dịch vụ, ngày giờ và để lại số điện thoại. Lotus Golf gọi xác nhận — bạn thanh toán tại quầy.',
    breadcrumb: 'Đặt lịch',
  },
  en: {
    metaTitle: 'Book Golf, Lessons & Restaurant Tables',
    metaDescription:
      'Book driving-range practice, a 9-hole round, golf lessons or a restaurant table at Lotus Golf. See prices instantly, no account needed, pay at the counter.',
    keywords: [
      'book golf Ho Chi Minh City',
      'book 9-hole golf',
      'golf tee time booking',
      'Lotus Golf',
    ],
    eyebrow: 'Book',
    title: 'Book in under a minute',
    description:
      'Choose a service, a date and time, and leave your phone number. Lotus Golf will call to confirm — you pay at the counter.',
    breadcrumb: 'Book',
  },
  ko: {
    metaTitle: '골프·레슨·레스토랑 온라인 예약',
    metaDescription:
      'Lotus Golf에서 드라이빙 레인지 연습, 9홀 라운드, 골프 레슨, 레스토랑 테이블을 예약하세요. 가격을 바로 확인할 수 있고, 회원가입 없이 현장 카운터에서 결제합니다.',
    keywords: ['호치민 골프 예약', '9홀 골프 예약', '골프 레슨 예약', 'Lotus Golf'],
    eyebrow: '예약',
    title: '1분이면 예약 완료',
    description:
      '서비스와 날짜·시간을 선택하고 연락처를 남겨 주세요. Lotus Golf에서 전화로 예약을 확인해 드리며, 결제는 현장 카운터에서 하시면 됩니다.',
    breadcrumb: '예약',
  },
} satisfies Record<SiteLang, unknown>;

export function bookingMetadata(lang: SiteLang): Metadata {
  const t = T[lang];
  return buildMetadata({
    lang,
    title: t.metaTitle,
    description: t.metaDescription,
    path: '/dat-lich',
    image: MEDIA.hero.home,
    keywords: t.keywords,
  });
}

export type BookingSearchParams = Promise<{ 'dich-vu'?: string | string[] }>;

export async function BookingPage({
  lang,
  searchParams,
}: {
  lang: SiteLang;
  searchParams: BookingSearchParams;
}) {
  const t = T[lang];
  const [catalog, contact, params] = await Promise.all([
    getCatalog(),
    getContactSettings(),
    searchParams,
  ]);
  const initial = typeof params['dich-vu'] === 'string' ? params['dich-vu'] : undefined;

  return (
    <>
      <PageHero
        eyebrow={t.eyebrow}
        title={t.title}
        description={t.description}
        image={MEDIA.hero.home}
        breadcrumbs={[{ label: t.breadcrumb }]}
        size="sm"
        lang={lang}
      />
      <Section>
        <BookingRequestForm
          catalog={localizeCatalog(catalog, lang)}
          initialServiceId={initial}
          hotline={contact.hotline}
          lang={lang}
        />
      </Section>
    </>
  );
}
