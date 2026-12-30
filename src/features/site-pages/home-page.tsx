import { ArrowRight, Clock, MapPin, Phone } from 'lucide-react';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';

import { Section, SectionHeader } from '@/components/common/section';
import { HeroCarousel } from '@/components/home/hero-carousel';
import { PromoTiles } from '@/components/home/promo-tiles';
import {
  ClubRentalCard,
  MenuSection,
  PromoGrid,
  ServiceCard,
  ServiceGrid,
} from '@/components/services/catalog-blocks';
import { Button } from '@/components/ui/button';
import { BLUR_DATA_URL, MEDIA } from '@/constants/media';
import { RESTAURANT_SERVICE_ID, visibleServices } from '@/data/catalog';
import { isActiveUntil } from '@/lib/active-until';
import { localePath, type SiteLang } from '@/lib/i18n/site';
import { localizeBanners, localizeCatalog } from '@/lib/i18n/translate-catalog';
import { buildMetadata } from '@/lib/seo';
import { getHomeBanners } from '@/server/services/homeBannerService';
import { getCatalog } from '@/server/services/serviceCatalogService';
import { getContactSettings } from '@/server/services/settingsService';

const T = {
  vi: {
    metaTitle: 'Lotus Golf — Sân golf 9 hố, sân tập bóng, học golf và nhà hàng',
    metaDescription:
      'Sân golf 9 hố tại TP. Hồ Chí Minh: gói 50/100 bóng tập, thuê gậy, ra sân một vòng 9 hố, học golf cùng huấn luyện viên và nhà hàng. Đặt lịch online, thanh toán tại quầy.',
    keywords: [
      'sân golf 9 hố',
      'sân tập golf',
      'học golf',
      'thuê gậy golf',
      'nhà hàng sân golf',
      'Lotus Golf',
    ],
    h1: 'Lotus Golf — sân golf 9 hố, sân tập bóng, học golf và nhà hàng',
    playEyebrow: 'Chơi golf',
    playTitle: 'Tập bóng hay ra sân 9 hố?',
    playDescription: 'Giá rõ ràng theo mỗi người. Chọn gói, đặt lịch, đến sân và chơi.',
    details: 'Xem chi tiết',
    lessonEyebrow: 'Học golf',
    lessonTitle: 'Chưa biết chơi? Bắt đầu cùng huấn luyện viên',
    allLessons: 'Tất cả gói học',
    restaurantEyebrow: 'Nhà hàng',
    restaurantTitle: 'Ăn ngon sau vòng golf',
    restaurantAlt: 'Nhóm golfer nâng ly bên bàn tiệc tại Lotus Restaurant',
    bookTable: 'Đặt bàn',
    seeMenu: 'Xem thực đơn',
    promoEyebrow: 'Khuyến mãi',
    promoTitle: 'Ưu đãi đang áp dụng',
    visitTitle: 'Hẹn gặp bạn ở sân',
    openDaily: 'Mở cửa hằng ngày',
    bookNow: 'Đặt lịch ngay',
    directions: 'Chỉ đường',
  },
  en: {
    metaTitle: 'Lotus Golf — 9-hole golf course, driving range, lessons & restaurant',
    metaDescription:
      'A 9-hole golf course in Ho Chi Minh City: 50/100-ball practice buckets, club rental, 9-hole rounds, golf lessons with our coaches and a restaurant. Book online, pay at the counter.',
    keywords: [
      '9-hole golf course',
      'driving range',
      'golf lessons',
      'golf club rental',
      'golf restaurant',
      'Ho Chi Minh City golf',
      'Lotus Golf',
    ],
    h1: 'Lotus Golf — 9-hole golf course, driving range, golf lessons and restaurant',
    playEyebrow: 'Play golf',
    playTitle: 'Practise or play 9 holes?',
    playDescription: 'Clear per-person prices. Pick a package, book, turn up and play.',
    details: 'See details',
    lessonEyebrow: 'Golf lessons',
    lessonTitle: 'New to golf? Start with a coach',
    allLessons: 'All lessons',
    restaurantEyebrow: 'Restaurant',
    restaurantTitle: 'Great food after your round',
    restaurantAlt: 'Golfers raising a toast over a shared meal at Lotus Restaurant',
    bookTable: 'Book a table',
    seeMenu: 'See the menu',
    promoEyebrow: 'Offers',
    promoTitle: 'Current offers',
    visitTitle: 'See you on the course',
    openDaily: 'Open daily',
    bookNow: 'Book now',
    directions: 'Get directions',
  },
  ko: {
    metaTitle: 'Lotus Golf — 9홀 골프 코스, 드라이빙 레인지, 골프 레슨, 레스토랑',
    metaDescription:
      '호치민시 9홀 골프 코스: 연습볼 50/100개 패키지, 클럽 대여, 9홀 라운드, 코치와 함께하는 골프 레슨, 레스토랑. 온라인 예약, 현장 결제.',
    keywords: [
      '호치민 골프',
      '9홀 골프장',
      '드라이빙 레인지',
      '골프 레슨',
      '골프 클럽 대여',
      '골프장 레스토랑',
      'Lotus Golf',
    ],
    h1: 'Lotus Golf — 9홀 골프 코스, 드라이빙 레인지, 골프 레슨, 레스토랑',
    playEyebrow: '골프 플레이',
    playTitle: '연습할까요, 9홀 라운드를 할까요?',
    playDescription: '1인 기준의 명확한 가격. 패키지를 고르고 예약한 뒤 오셔서 즐기세요.',
    details: '자세히 보기',
    lessonEyebrow: '골프 레슨',
    lessonTitle: '골프가 처음이신가요? 코치와 함께 시작하세요',
    allLessons: '전체 레슨',
    restaurantEyebrow: '레스토랑',
    restaurantTitle: '라운드 후 즐기는 맛있는 식사',
    restaurantAlt: 'Lotus Restaurant에서 건배하는 골퍼들',
    bookTable: '테이블 예약',
    seeMenu: '메뉴 보기',
    promoEyebrow: '프로모션',
    promoTitle: '진행 중인 혜택',
    visitTitle: '코스에서 만나요',
    openDaily: '매일 영업',
    bookNow: '지금 예약',
    directions: '오시는 길',
  },
} satisfies Record<SiteLang, unknown>;

export function homeMetadata(lang: SiteLang): Metadata {
  const t = T[lang];
  return buildMetadata({
    lang,
    title: t.metaTitle,
    description: t.metaDescription,
    path: '/',
    keywords: t.keywords,
  });
}

export async function HomePage({ lang }: { lang: SiteLang }) {
  const t = T[lang];
  const href = (path: string) => localePath(lang, path);
  const [rawCatalog, contact, rawBanners] = await Promise.all([
    getCatalog(),
    getContactSettings(),
    getHomeBanners(),
  ]);
  const catalog = localizeCatalog(rawCatalog, lang);
  const banners = localizeBanners(rawBanners, lang);
  const play = visibleServices(catalog, 'play');
  const lessons = visibleServices(catalog, 'lesson');
  const hasPromos = catalog.promos.some((p) => p.visible && isActiveUntil(p.until));

  return (
    <>
      {/* Banner lớn trượt + 4 banner nhỏ — sửa ở Admin → Banner trang chủ */}
      <section className="pb-10 md:pb-14">
        <h1 className="sr-only">{t.h1}</h1>
        {/* Banner tràn hai bên rìa màn hình; hàng banner nhỏ vẫn nằm trong khung trang. */}
        <HeroCarousel
          slides={banners.slides.filter((s) => s.visible && isActiveUntil(s.until))}
          lang={lang}
        />
        <div className="container-lotus pt-3 md:pt-4">
          <PromoTiles tiles={banners.tiles.filter((tile) => tile.visible)} />
        </div>
      </section>

      {/* 1. Chơi golf */}
      <Section>
        <SectionHeader
          eyebrow={t.playEyebrow}
          title={t.playTitle}
          description={t.playDescription}
          action={
            <Button asChild variant="outline">
              <Link href={href('/choi-golf')}>
                {t.details}
                <ArrowRight aria-hidden />
              </Link>
            </Button>
          }
        />
        <ServiceGrid services={play} lang={lang} />
        <div className="mt-5">
          <ClubRentalCard clubRental={catalog.clubRental} lang={lang} />
        </div>
      </Section>

      {/* 2. Học golf */}
      {lessons.length ? (
        <Section tone="surface">
          <SectionHeader
            eyebrow={t.lessonEyebrow}
            title={t.lessonTitle}
            action={
              <Button asChild variant="outline">
                <Link href={href('/hoc-golf')}>
                  {t.allLessons}
                  <ArrowRight aria-hidden />
                </Link>
              </Button>
            }
          />
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {lessons.slice(0, 3).map((service) => (
              <ServiceCard key={service.id} service={service} lang={lang} />
            ))}
          </div>
        </Section>
      ) : null}

      {/* 3. Nhà hàng */}
      <Section>
        <div className="grid gap-10 lg:grid-cols-[1fr_1.2fr] lg:items-start">
          <div>
            <SectionHeader
              eyebrow={t.restaurantEyebrow}
              title={t.restaurantTitle}
              description={catalog.restaurant.intro}
              className="mb-8 md:mb-8"
            />
            <div className="relative aspect-[4/3] overflow-hidden rounded-[var(--radius-xl)]">
              <Image
                src={MEDIA.restaurant.golfersToast}
                alt={t.restaurantAlt}
                fill
                sizes="(min-width: 1024px) 40vw, 100vw"
                placeholder="blur"
                blurDataURL={BLUR_DATA_URL}
                className="object-cover"
              />
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button asChild variant="accent">
                <Link href={href(`/dat-lich?dich-vu=${RESTAURANT_SERVICE_ID}`)}>{t.bookTable}</Link>
              </Button>
              <Button asChild variant="outline">
                <Link href={href('/nha-hang')}>{t.seeMenu}</Link>
              </Button>
            </div>
          </div>
          <MenuSection menu={catalog.restaurant.menu} limit={6} lang={lang} />
        </div>
      </Section>

      {/* 4. Khuyến mãi */}
      {hasPromos ? (
        <Section tone="ivory">
          <SectionHeader eyebrow={t.promoEyebrow} title={t.promoTitle} />
          <PromoGrid promos={catalog.promos} lang={lang} />
        </Section>
      ) : null}

      {/* 5. Liên hệ */}
      <Section tone="navy">
        <div className="grid gap-8 md:grid-cols-[1fr_auto] md:items-center">
          <div>
            <h2 className="text-3xl text-[var(--color-champagne-50)] md:text-4xl">
              {t.visitTitle}
            </h2>
            <ul className="mt-6 space-y-3 text-[var(--color-navy-100)]">
              <li className="flex gap-3">
                <MapPin
                  className="mt-0.5 size-5 shrink-0 text-[var(--color-champagne-300)]"
                  aria-hidden
                />
                {contact.address}
              </li>
              <li className="flex gap-3">
                <Clock
                  className="mt-0.5 size-5 shrink-0 text-[var(--color-champagne-300)]"
                  aria-hidden
                />
                {t.openDaily} {contact.openHours}
              </li>
              <li className="flex gap-3">
                <Phone
                  className="mt-0.5 size-5 shrink-0 text-[var(--color-champagne-300)]"
                  aria-hidden
                />
                <a href={`tel:${contact.hotline.replace(/\s/g, '')}`} className="hover:text-white">
                  {contact.hotline}
                </a>
              </li>
            </ul>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button asChild variant="gold" size="lg">
              <Link href={href('/dat-lich')}>
                {t.bookNow}
                <ArrowRight aria-hidden />
              </Link>
            </Button>
            <Button asChild variant="inverse-outline" size="lg">
              <a href={contact.mapUrl} target="_blank" rel="noopener noreferrer">
                <MapPin aria-hidden />
                {t.directions}
              </a>
            </Button>
          </div>
        </div>
      </Section>
    </>
  );
}
