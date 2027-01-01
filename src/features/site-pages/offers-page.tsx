import { ArrowRight } from 'lucide-react';
import type { Metadata } from 'next';
import Link from 'next/link';

import { PageHero } from '@/components/common/page-hero';
import { Section } from '@/components/common/section';
import { PromoGrid } from '@/components/services/catalog-blocks';
import { Button } from '@/components/ui/button';
import { MEDIA } from '@/constants/media';
import { localePath, type SiteLang } from '@/lib/i18n/site';
import { localizeCatalog } from '@/lib/i18n/translate-catalog';
import { buildMetadata } from '@/lib/seo';
import { getCatalog } from '@/server/services/serviceCatalogService';

const T = {
  vi: {
    metaTitle: 'Khuyến mãi sân golf, sân tập & nhà hàng',
    metaDescription:
      'Ưu đãi đang áp dụng tại Lotus Golf, TP.HCM: giá sân tập, ra sân 9 hố, Golf Night, học golf và combo nhà hàng bên hồ sen. Cập nhật thường xuyên.',
    keywords: ['khuyến mãi golf', 'ưu đãi sân golf', 'Lotus Golf'],
    eyebrow: 'Khuyến mãi',
    title: 'Ưu đãi đang áp dụng',
    description:
      'Nhắc nhân viên chương trình bạn muốn dùng khi được gọi xác nhận hoặc khi thanh toán tại quầy.',
    breadcrumb: 'Khuyến mãi',
    bannerAlt:
      'Nữ golfer đội mũ xanh kéo xe gậy trên fairway Lotus Golf, phía sau là các golfer đang ra sân',
    bookNow: 'Đặt lịch ngay',
  },
  en: {
    metaTitle: 'Golf, Driving Range & Restaurant Offers',
    metaDescription:
      'Current offers at Lotus Golf, Ho Chi Minh City: driving range and 9-hole deals, Golf Night, golf lessons and lakeside restaurant combos.',
    keywords: [
      'golf offers',
      'golf course deals',
      'Ho Chi Minh City golf promotions',
      'Lotus Golf',
    ],
    eyebrow: 'Offers',
    title: 'Current offers',
    description:
      'Just mention the offer you’d like to use when our staff call to confirm your booking, or when you pay at the counter.',
    breadcrumb: 'Offers',
    bannerAlt:
      'A golfer in a green bucket hat pulling her trolley on the Lotus Golf fairway, with other players behind her',
    bookNow: 'Book now',
  },
  ko: {
    metaTitle: '골프·연습장·레스토랑 프로모션',
    metaDescription:
      'Lotus Golf에서 진행 중인 프로모션: 연습볼 패키지, 9홀 라운드, 골프 레슨, 레스토랑.',
    keywords: ['골프 프로모션', '골프장 할인', '호치민 골프 할인', 'Lotus Golf'],
    eyebrow: '프로모션',
    title: '진행 중인 혜택',
    description:
      '이용하실 프로모션은 직원의 예약 확인 전화 때나 현장 카운터에서 결제하실 때 말씀해 주세요.',
    breadcrumb: '프로모션',
    bannerAlt:
      'Lotus Golf 페어웨이에서 골프 카트를 끄는 초록 모자의 여성 골퍼, 뒤로 라운드 중인 골퍼들',
    bookNow: '지금 예약',
  },
} satisfies Record<SiteLang, unknown>;

/**
 * Thẻ không hiện ở trang Khuyến mãi (bỏ theo yêu cầu 30/12/2026). "Golf Night — Sân lên đèn
 * mỗi đêm" vẫn giữ trong dữ liệu vì dải Golf Night ở trang chủ dùng nó.
 */
const HIDDEN_ON_OFFERS_PAGE = ['km-golf-night'];

export function offersMetadata(lang: SiteLang): Metadata {
  const t = T[lang];
  return buildMetadata({
    lang,
    title: t.metaTitle,
    description: t.metaDescription,
    path: '/khuyen-mai',
    image: MEDIA.hero.membership,
    keywords: t.keywords,
  });
}

export async function OffersPage({ lang }: { lang: SiteLang }) {
  const t = T[lang];
  const catalog = localizeCatalog(await getCatalog(), lang);

  return (
    <>
      <PageHero
        lang={lang}
        eyebrow={t.eyebrow}
        title={t.title}
        description={t.description}
        image={MEDIA.hero.membership}
        banner={{ src: MEDIA.lotus.offersBanner, width: 2000, height: 667, alt: t.bannerAlt }}
        breadcrumbs={[{ label: t.breadcrumb }]}
        size="sm"
      />
      <Section>
        <PromoGrid
          promos={catalog.promos.filter((p) => !HIDDEN_ON_OFFERS_PAGE.includes(p.id))}
          lang={lang}
        />
        <div className="mt-10 text-center">
          <Button asChild variant="accent" size="lg">
            <Link href={localePath(lang, '/dat-lich')}>
              {t.bookNow}
              <ArrowRight aria-hidden />
            </Link>
          </Button>
        </div>
      </Section>
    </>
  );
}
