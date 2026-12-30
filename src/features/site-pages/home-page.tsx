import {
  ArrowRight,
  ArrowUpRight,
  Clock,
  Flag,
  Lightbulb,
  MapPin,
  Phone,
  Star,
  Tag,
} from 'lucide-react';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';

import { Section, SectionHeader } from '@/components/common/section';
import { HeroCarousel } from '@/components/home/hero-carousel';
import { bookingHref, PromoGrid } from '@/components/services/catalog-blocks';
import { Button } from '@/components/ui/button';
import { BLUR_DATA_URL, MEDIA } from '@/constants/media';
import { GOOGLE_RATING } from '@/constants/site';
import { visibleServices } from '@/data/catalog';
import { isActiveUntil } from '@/lib/active-until';
import { localePath, type SiteLang } from '@/lib/i18n/site';
import { localizeBanners, localizeCatalog, priceTextFor } from '@/lib/i18n/translate-catalog';
import { buildMetadata } from '@/lib/seo';
import { cn } from '@/lib/utils';
import { getHomeBanners } from '@/server/services/homeBannerService';
import { getCatalog } from '@/server/services/serviceCatalogService';
import { getContactSettings } from '@/server/services/settingsService';

const T = {
  vi: {
    metaTitle: 'Lotus Golf — Sân golf 9 hố, sân tập bóng và nhà hàng bên hồ sen',
    metaDescription:
      'Sân golf 9 hố giữa TP. Hồ Chí Minh: tập bóng từ 100.000đ, ra sân 9 hố theo khung giờ, sân lên đèn mỗi tối đến 22:00, nhà hàng bên hồ sen và cà phê. Đặt lịch online, thanh toán tại quầy.',
    keywords: [
      'sân golf 9 hố',
      'sân tập golf',
      'golf buổi tối',
      'thuê gậy golf',
      'nhà hàng sân golf',
      'Lotus Golf',
    ],
    h1: 'Lotus Golf — sân golf 9 hố, sân tập bóng, nhà hàng và cà phê giữa TP. Hồ Chí Minh',
    highlights: [
      { title: 'Sân 9 hố & sân tập', note: 'Ngay giữa TP. Hồ Chí Minh' },
      { title: 'Mở cửa hằng ngày', note: '' },
      { title: 'Sân lên đèn mỗi tối', note: 'Golf Night đến 22:00' },
      { title: 'Chỉ từ', note: '' },
    ],
    playEyebrow: 'Bảng giá',
    playTitle: 'Tập bóng hay ra sân 9 hố?',
    playDescription: 'Giá theo mỗi người, theo khung giờ. Chọn gói, đặt lịch, đến sân và chơi.',
    fullPrices: 'Xem bảng giá đầy đủ',
    from: 'Từ',
    bookShort: 'Đặt ngay',
    bestValue: 'Giá tốt nhất ngày',
    picks: {
      practice: {
        title: 'Tập bóng 100 quả',
        note: 'Ba khung giờ: 6h – 9h · 9h – 15h · 15h – 20h',
      },
      round: { title: 'Ra sân 9 hố ngày thường', note: 'Thứ 2 – Thứ 6 · giá tốt nhất 9h – 15h' },
      weekend: { title: 'Ra sân 9 hố cuối tuần', note: 'Cả ngày Thứ 7, Chủ nhật' },
      card: { title: 'Thẻ 1.000 bóng', note: 'Tặng 01 vòng golf 9 hố' },
    },
    clubRental: 'Thuê gậy',
    expEyebrow: 'Trải nghiệm tại Lotus',
    expTitle: 'Chơi golf, ăn ngon, nghỉ ngơi trong một điểm đến',
    experiences: {
      course: {
        eyebrow: 'Sân golf',
        title: 'Sân 9 hố giữa thành phố',
        text: 'Fairway xanh mướt, xa xa là đường chân trời thành phố.',
        alt: 'Ba golfer trên green Lotus Golf lúc hoàng hôn, phía xa là các toà nhà cao tầng',
      },
      restaurant: {
        eyebrow: 'Nhà hàng',
        title: 'Vườn ẩm thực bên hồ sen',
        text: 'Món Việt, tiệc nhóm và sự kiện cạnh đầm sen.',
        alt: 'Bàn tiệc gỗ bên hồ sen tại Lotus Restaurant',
      },
      cafe: {
        eyebrow: 'Cà phê',
        title: 'Cà phê Lotus',
        text: 'Góc nghỉ chân mát mẻ trước và sau vòng golf.',
        alt: 'Sảnh cà phê Lotus Golf với sofa, quầy bar và bảng hiệu Lotus Golf',
      },
    },
    discover: 'Khám phá',
    nightEyebrow: 'Golf Night',
    nightTitle: 'Sân lên đèn mỗi tối',
    nightIntro:
      'Tan làm vẫn kịp một vòng golf: sân sáng đèn đến 22:00, gió mát và bữa tối ngay bên hồ sen.',
    nightAlt: 'Tiệc nướng BBQ và golfer vui chơi dưới ánh đèn sân Lotus Golf buổi tối',
    seeOffers: 'Xem ưu đãi',
    callToBook: 'Gọi đặt chỗ',
    promoEyebrow: 'Khuyến mãi',
    promoTitle: 'Ưu đãi đang áp dụng',
    allPromos: 'Xem tất cả ưu đãi',
    ratingLabel: 'Đánh giá trên Google',
    ratingCount: (n: number) => `Hơn ${n} lượt đánh giá của khách đã đến sân`,
    ratingCta: 'Đọc đánh giá trên Google',
    visitTitle: 'Hẹn gặp bạn ở sân',
    openDaily: 'Mở cửa hằng ngày',
    bookNow: 'Đặt lịch ngay',
    directions: 'Chỉ đường',
  },
  en: {
    metaTitle: 'Lotus Golf — 9-hole course, driving range and lakeside restaurant',
    metaDescription:
      'A 9-hole golf course in the heart of Ho Chi Minh City: practice from 100,000 VND, 9-hole rounds priced by time slot, floodlit every evening until 10pm, a lotus-lake restaurant and a café. Book online, pay at the counter.',
    keywords: [
      '9-hole golf course',
      'driving range',
      'night golf',
      'golf club rental',
      'golf restaurant',
      'Ho Chi Minh City golf',
      'Lotus Golf',
    ],
    h1: 'Lotus Golf — 9-hole course, driving range, restaurant and café in Ho Chi Minh City',
    highlights: [
      { title: '9 holes & driving range', note: 'In the heart of Ho Chi Minh City' },
      { title: 'Open daily', note: '' },
      { title: 'Floodlit every evening', note: 'Golf Night until 10pm' },
      { title: 'From', note: '' },
    ],
    playEyebrow: 'Prices',
    playTitle: 'Practise or play 9 holes?',
    playDescription: 'Per-person prices by time slot. Pick a package, book, turn up and play.',
    fullPrices: 'See full price list',
    from: 'From',
    bookShort: 'Book now',
    bestValue: 'Best value',
    picks: {
      practice: {
        title: '100-ball practice bucket',
        note: 'Three slots: 6am – 9am · 9am – 3pm · 3pm – 8pm',
      },
      round: { title: '9-hole round, weekdays', note: 'Mon – Fri · best price 9am – 3pm' },
      weekend: { title: '9-hole round, weekends', note: 'All day Saturday and Sunday' },
      card: { title: '1,000-ball card', note: 'Includes one free 9-hole round' },
    },
    clubRental: 'Club rental',
    expEyebrow: 'The Lotus experience',
    expTitle: 'Golf, good food and time to unwind in one place',
    experiences: {
      course: {
        eyebrow: 'Golf course',
        title: '9 holes in the city',
        text: 'Lush fairways with the city skyline on the horizon.',
        alt: 'Three golfers on a Lotus Golf green at sunset with high-rises in the distance',
      },
      restaurant: {
        eyebrow: 'Restaurant',
        title: 'Lotus-lake dining garden',
        text: 'Vietnamese dishes, group parties and events by the lotus pond.',
        alt: 'A wooden dining table beside the lotus lake at Lotus Restaurant',
      },
      cafe: {
        eyebrow: 'Café',
        title: 'Lotus Café',
        text: 'A cool spot to relax before and after your round.',
        alt: 'The Lotus Golf café lounge with sofas, a bar and the Lotus Golf sign',
      },
    },
    discover: 'Explore',
    nightEyebrow: 'Golf Night',
    nightTitle: 'Floodlit every evening',
    nightIntro:
      'Still time for a round after work: the course is lit until 10pm, with a cool breeze and dinner by the lotus lake.',
    nightAlt: 'A BBQ feast and golfers enjoying the floodlit Lotus Golf course at night',
    seeOffers: 'See offers',
    callToBook: 'Call to book',
    promoEyebrow: 'Offers',
    promoTitle: 'Current offers',
    allPromos: 'See all offers',
    ratingLabel: 'Rated on Google',
    ratingCount: (n: number) => `More than ${n} reviews from golfers who have visited`,
    ratingCta: 'Read reviews on Google',
    visitTitle: 'See you on the course',
    openDaily: 'Open daily',
    bookNow: 'Book now',
    directions: 'Get directions',
  },
  ko: {
    metaTitle: 'Lotus Golf — 9홀 골프 코스, 드라이빙 레인지, 연못가 레스토랑',
    metaDescription:
      '호치민시 중심의 9홀 골프 코스: 연습볼 100,000동부터, 시간대별 9홀 라운드, 매일 밤 22시까지 야간 조명, 연꽃 연못 레스토랑과 카페. 온라인 예약, 현장 결제.',
    keywords: [
      '호치민 골프',
      '9홀 골프장',
      '드라이빙 레인지',
      '야간 골프',
      '골프 클럽 대여',
      '골프장 레스토랑',
      'Lotus Golf',
    ],
    h1: 'Lotus Golf — 호치민시의 9홀 골프 코스, 드라이빙 레인지, 레스토랑, 카페',
    highlights: [
      { title: '9홀 코스 & 연습장', note: '호치민시 중심' },
      { title: '매일 영업', note: '' },
      { title: '매일 밤 야간 조명', note: '골프 나이트 22시까지' },
      { title: '최저', note: '' },
    ],
    playEyebrow: '요금',
    playTitle: '연습할까요, 9홀 라운드를 할까요?',
    playDescription: '1인 기준, 시간대별 요금. 패키지를 고르고 예약한 뒤 오셔서 즐기세요.',
    fullPrices: '전체 요금 보기',
    from: '최저',
    bookShort: '예약하기',
    bestValue: '하루 중 최저가',
    picks: {
      practice: { title: '연습볼 100개', note: '세 시간대: 06–09시 · 09–15시 · 15–20시' },
      round: { title: '평일 9홀 라운드', note: '월–금 · 09–15시 최저가' },
      weekend: { title: '주말 9홀 라운드', note: '토요일, 일요일 종일' },
      card: { title: '연습볼 1,000개 카드', note: '9홀 라운드 1회 무료' },
    },
    clubRental: '클럽 대여',
    expEyebrow: 'Lotus에서의 경험',
    expTitle: '골프, 맛있는 식사, 휴식을 한 곳에서',
    experiences: {
      course: {
        eyebrow: '골프 코스',
        title: '도심 속 9홀 코스',
        text: '푸른 페어웨이 너머로 도시 스카이라인이 펼쳐집니다.',
        alt: '해 질 녘 Lotus Golf 그린 위의 골퍼 세 명과 멀리 보이는 고층 빌딩',
      },
      restaurant: {
        eyebrow: '레스토랑',
        title: '연꽃 연못 가든 레스토랑',
        text: '연못가에서 즐기는 베트남 요리, 단체 연회와 행사.',
        alt: 'Lotus Restaurant 연꽃 연못가의 나무 식탁',
      },
      cafe: {
        eyebrow: '카페',
        title: 'Lotus 카페',
        text: '라운드 전후로 쉬어 가기 좋은 시원한 공간.',
        alt: '소파와 바, Lotus Golf 간판이 있는 카페 라운지',
      },
    },
    discover: '둘러보기',
    nightEyebrow: '골프 나이트',
    nightTitle: '매일 밤 조명이 켜지는 코스',
    nightIntro:
      '퇴근 후에도 라운드 한 번은 충분합니다. 22시까지 조명이 켜지고, 연꽃 연못가에서 저녁 식사도 즐길 수 있습니다.',
    nightAlt: '야간 조명 아래 Lotus Golf 코스에서 BBQ와 골프를 즐기는 사람들',
    seeOffers: '혜택 보기',
    callToBook: '전화 예약',
    promoEyebrow: '프로모션',
    promoTitle: '진행 중인 혜택',
    allPromos: '모든 혜택 보기',
    ratingLabel: 'Google 평점',
    ratingCount: (n: number) => `다녀간 고객의 리뷰 ${n}개 이상`,
    ratingCta: 'Google 리뷰 보기',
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

/** Số ưu đãi hiện ở trang chủ; đủ danh sách ở trang Khuyến mãi. */
const HOME_PROMO_LIMIT = 3;

/** Hai chương trình Golf Night có dải riêng trên trang chủ, không lặp lại ở lưới ưu đãi. */
const GOLF_NIGHT_PROMO_IDS = ['km-golf-night', 'km-golf-night-bbq'];

/**
 * Bảng giá rút gọn: 4 lựa chọn chính, mỗi lựa chọn gom các khung giờ của cùng một gói
 * và hiện giá thấp nhất ("Từ ..."). Đủ bảng giá ở trang Chơi golf.
 */
const PRICE_PICKS = [
  { key: 'practice', ids: ['bong-100-gio-vang', 'bong-100', 'bong-100-chieu'], featured: false },
  { key: 'round', ids: ['ra-san-gio-vang', 'ra-san-sang', 'ra-san-ngay-thuong'], featured: true },
  { key: 'weekend', ids: ['ra-san-cuoi-tuan'], featured: false },
  { key: 'card', ids: ['the-1000-bong'], featured: false },
] as const;

const EXPERIENCES = [
  {
    key: 'course',
    path: '/choi-golf',
    image: MEDIA.lotus.playBanner,
    position: 'object-[6%_center]',
  },
  {
    key: 'restaurant',
    path: '/nha-hang',
    image: MEDIA.restaurant.lakeTerrace,
    position: 'object-center',
  },
  { key: 'cafe', path: '/ca-phe', image: MEDIA.lotus.cafeBanner, position: 'object-[22%_center]' },
] as const;

const HIGHLIGHT_ICONS = [Flag, Clock, Lightbulb, Tag];

/** "400.000đ" → số và chữ "đ" tách riêng để tô màu. */
function splitPrice(price: string) {
  const match = price.match(/^(.*\d)\s*(đ)$/);
  return match ? { amount: match[1], currency: match[2] } : { amount: price, currency: '' };
}

function Stars({ score }: { score: number }) {
  return (
    <span className="flex gap-0.5" aria-hidden>
      {[1, 2, 3, 4, 5].map((n) => (
        <span key={n} className="relative size-5">
          <Star className="absolute inset-0 size-5 text-[var(--color-champagne-200)]" />
          <span
            className="absolute inset-0 overflow-hidden"
            style={{ width: `${Math.max(0, Math.min(1, score - n + 1)) * 100}%` }}
          >
            <Star className="size-5 fill-[var(--color-champagne-500)] text-[var(--color-champagne-500)]" />
          </span>
        </span>
      ))}
    </span>
  );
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
  const activePromos = catalog.promos.filter((p) => p.visible && isActiveUntil(p.until));
  const nightPromos = GOLF_NIGHT_PROMO_IDS.map((id) =>
    activePromos.find((p) => p.id === id),
  ).filter((p): p is NonNullable<typeof p> => Boolean(p));
  const otherPromos = activePromos.filter((p) => !GOLF_NIGHT_PROMO_IDS.includes(p.id));

  const picks = PRICE_PICKS.flatMap((pick) => {
    const services = pick.ids
      .map((id) => play.find((s) => s.id === id))
      .filter((s): s is NonNullable<typeof s> => Boolean(s));
    if (!services.length) return [];
    const cheapest = services.reduce((a, b) => (b.price < a.price ? b : a));
    const fromPrice = services.some((s) => s.price !== cheapest.price);
    return [{ ...pick, service: cheapest, fromPrice }];
  });
  const cheapestPlay = play.filter((s) => s.price > 0).sort((a, b) => a.price - b.price)[0];
  const hotlineHref = `tel:${contact.hotline.replace(/\s/g, '')}`;
  const ratingCount = Math.floor(GOOGLE_RATING.count / 10) * 10;
  const ratingScore = GOOGLE_RATING.score.toLocaleString(lang === 'vi' ? 'vi-VN' : 'en-US');

  const highlightNotes = [
    t.highlights[0].note,
    contact.openHours,
    t.highlights[2].note,
    cheapestPlay?.name ?? '',
  ];
  const highlightTitles = [
    t.highlights[0].title,
    t.highlights[1].title,
    t.highlights[2].title,
    cheapestPlay ? `${t.highlights[3].title} ${priceTextFor(lang, cheapestPlay.price)}` : '',
  ];

  return (
    <>
      {/* Banner lớn trượt — sửa ở Admin → Banner trang chủ */}
      <section>
        <h1 className="sr-only">{t.h1}</h1>
        <HeroCarousel
          slides={banners.slides.filter((s) => s.visible && isActiveUntil(s.until))}
          lang={lang}
        />
      </section>

      {/* 1. Bốn điểm nhấn — khách nắm ngay Lotus có gì mà không cần cuộn */}
      <section className="border-b border-[var(--color-border)] bg-white">
        <ul className="container-lotus grid grid-cols-2 gap-y-6 py-6 md:py-8 lg:grid-cols-4">
          {highlightTitles.map((title, i) => {
            if (!title) return null;
            const Icon = HIGHLIGHT_ICONS[i];
            return (
              <li
                key={i}
                className={cn(
                  'flex flex-col items-start gap-3 px-4 sm:flex-row sm:items-center md:gap-4 md:px-6',
                  i > 0 && 'lg:border-l lg:border-[var(--color-border)]',
                  i % 2 === 1 && 'border-l border-[var(--color-border)] lg:border-l',
                )}
              >
                <span className="grid size-11 shrink-0 place-items-center rounded-full bg-[var(--color-golf-50)] text-[var(--color-golf-700)] md:size-12">
                  <Icon className="size-5" aria-hidden />
                </span>
                <span className="min-w-0">
                  <span className="block text-[15px] leading-snug font-semibold text-[var(--color-golf-900)] md:text-base">
                    {title}
                  </span>
                  {highlightNotes[i] ? (
                    <span className="mt-0.5 block text-[13px] leading-snug text-[var(--color-muted)] md:text-sm">
                      {highlightNotes[i]}
                    </span>
                  ) : null}
                </span>
              </li>
            );
          })}
        </ul>
      </section>

      {/* 2. Bảng giá rút gọn — 4 lựa chọn chính, nền trắng sen */}
      <section className="section-y bg-[var(--color-lotus-white)]">
        <div className="container-lotus">
          <SectionHeader
            eyebrow={t.playEyebrow}
            title={t.playTitle}
            description={t.playDescription}
            action={
              <Button asChild variant="accent">
                <Link href={href('/choi-golf')}>
                  {t.fullPrices}
                  <ArrowRight aria-hidden />
                </Link>
              </Button>
            }
          />

          <div className="grid gap-4 pt-2 sm:grid-cols-2 xl:grid-cols-4">
            {picks.map(({ key, service, fromPrice, featured }) => {
              const pick = t.picks[key];
              const { amount, currency } = splitPrice(priceTextFor(lang, service.price));
              return (
                <div
                  key={key}
                  className={cn(
                    'relative flex flex-col rounded-[var(--radius-xl)] p-6',
                    featured
                      ? 'border-2 border-[var(--color-champagne-300)] bg-[var(--color-golf-900)] text-[var(--color-ivory)] shadow-[var(--shadow-lift)]'
                      : 'border border-[var(--color-champagne-200)] bg-white shadow-[var(--shadow-card)] transition-shadow hover:shadow-[var(--shadow-lift)]',
                  )}
                >
                  {featured ? (
                    <span className="absolute -top-3 left-6 rounded-full bg-[var(--color-champagne-300)] px-3 py-0.5 text-xs font-semibold text-[var(--color-golf-900)]">
                      {t.bestValue}
                    </span>
                  ) : null}
                  <h3
                    className={cn(
                      'text-lg leading-snug',
                      featured ? 'text-[var(--color-ivory)]' : 'text-[var(--color-golf-900)]',
                    )}
                  >
                    {pick.title}
                  </h3>
                  <p className="mt-4 flex flex-wrap items-baseline gap-x-1.5">
                    {fromPrice ? (
                      <span
                        className={cn(
                          'text-sm',
                          featured ? 'text-[var(--color-golf-100)]' : 'text-[var(--color-muted)]',
                        )}
                      >
                        {t.from}
                      </span>
                    ) : null}
                    <span
                      className={cn(
                        'text-[2.125rem] leading-none font-semibold tracking-tight tabular-nums',
                        featured ? 'text-[var(--color-ivory)]' : 'text-[var(--color-golf-800)]',
                      )}
                    >
                      {amount}
                    </span>
                    {currency ? (
                      <span
                        className={cn(
                          'text-lg font-semibold',
                          featured
                            ? 'text-[var(--color-champagne-300)]'
                            : 'text-[var(--color-champagne-600)]',
                        )}
                      >
                        {currency}
                      </span>
                    ) : null}
                    <span
                      className={cn(
                        'text-sm',
                        featured ? 'text-[var(--color-ivory)]/60' : 'text-[var(--color-muted)]',
                      )}
                    >
                      / {service.unit}
                    </span>
                  </p>
                  <p
                    className={cn(
                      'mt-4 flex flex-1 items-start gap-2 text-sm leading-relaxed',
                      featured ? 'text-[var(--color-golf-100)]' : 'text-[var(--color-golf-700)]',
                    )}
                  >
                    <Clock
                      className={cn(
                        'mt-0.5 size-4 shrink-0',
                        featured
                          ? 'text-[var(--color-champagne-300)]'
                          : 'text-[var(--color-champagne-500)]',
                      )}
                      aria-hidden
                    />
                    {pick.note}
                  </p>
                  <Link
                    href={bookingHref(service.id, lang)}
                    className={cn(
                      'mt-6 inline-flex items-center gap-2 self-start text-sm font-semibold hover:underline',
                      featured ? 'text-[var(--color-champagne-300)]' : 'text-[var(--color-accent)]',
                    )}
                  >
                    {t.bookShort}
                    <ArrowRight className="size-4" aria-hidden />
                  </Link>
                </div>
              );
            })}
          </div>

          {catalog.clubRental.visible ? (
            <div
              id="thue-gay"
              className="mt-8 flex scroll-mt-28 flex-col gap-3 border-t border-[var(--color-champagne-200)] pt-6 sm:flex-row sm:items-center sm:justify-between"
            >
              <p className="text-sm text-[var(--color-muted)]">
                <span className="font-semibold text-[var(--color-foreground)]">{t.clubRental}</span>
                {catalog.clubRental.description ? ` · ${catalog.clubRental.description}` : null}
              </p>
              <p className="shrink-0">
                <span className="text-2xl font-semibold text-[var(--color-golf-800)] tabular-nums">
                  {priceTextFor(lang, catalog.clubRental.price)}
                </span>
                {catalog.clubRental.price ? (
                  <span className="ml-1 text-sm text-[var(--color-muted)]">
                    / {catalog.clubRental.unit}
                  </span>
                ) : null}
              </p>
            </div>
          ) : null}
        </div>
      </section>

      {/* 3. Trải nghiệm — 3 ô ảnh lớn dẫn sang Chơi golf, Nhà hàng, Cà phê */}
      <Section>
        <SectionHeader eyebrow={t.expEyebrow} title={t.expTitle} />
        <div className="grid gap-4 md:grid-cols-3 md:gap-5">
          {EXPERIENCES.map((item) => {
            const copy = t.experiences[item.key];
            return (
              <Link
                key={item.key}
                href={href(item.path)}
                className="group relative isolate flex aspect-[5/4] flex-col justify-end overflow-hidden rounded-[var(--radius-xl)] bg-[var(--color-golf-900)] p-6 text-white sm:aspect-[16/10] md:aspect-[4/5] md:p-7"
              >
                <Image
                  src={item.image}
                  alt={copy.alt}
                  fill
                  sizes="(min-width: 768px) 33vw, 100vw"
                  placeholder="blur"
                  blurDataURL={BLUR_DATA_URL}
                  className={cn(
                    '-z-10 object-cover transition-transform duration-700 group-hover:scale-105 motion-reduce:transition-none',
                    item.position,
                  )}
                />
                <div
                  className="absolute inset-0 -z-10 bg-gradient-to-t from-[var(--color-golf-950)]/90 via-[var(--color-golf-950)]/30 to-transparent"
                  aria-hidden
                />
                <p className="eyebrow mb-2 text-[var(--color-champagne-300)]">{copy.eyebrow}</p>
                <h3 className="text-2xl text-white">{copy.title}</h3>
                <p className="mt-2 max-w-sm text-sm leading-relaxed text-white/80">{copy.text}</p>
                <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[var(--color-champagne-300)]">
                  {t.discover}
                  <ArrowRight
                    className="size-4 transition-transform group-hover:translate-x-1"
                    aria-hidden
                  />
                </span>
              </Link>
            );
          })}
        </div>
      </Section>

      {/* 4. Golf Night — điểm khác biệt: sân lên đèn mỗi tối */}
      {nightPromos.length ? (
        <section className="bg-[var(--color-golf-950)] text-[var(--color-ivory)]">
          <div className="container-lotus grid items-center gap-10 py-14 md:py-20 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
            <div>
              <p className="eyebrow mb-3 text-[var(--color-champagne-300)]">{t.nightEyebrow}</p>
              <h2 className="text-[1.75rem] text-[var(--color-ivory)] md:text-[2.25rem] lg:text-[2.5rem]">
                {t.nightTitle}
              </h2>
              <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-[var(--color-golf-100)] md:text-base">
                {t.nightIntro}
              </p>
              <ul className="mt-8 space-y-4">
                {nightPromos.map((promo) => {
                  const [name, tagline] = promo.title.split(' — ');
                  return (
                    <li
                      key={promo.id}
                      className="rounded-[var(--radius-xl)] border border-white/10 bg-white/[0.04] p-5"
                    >
                      <p className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                        <span className="text-lg font-semibold text-[var(--color-ivory)]">
                          {name}
                        </span>
                        {promo.period ? (
                          <span className="text-sm font-medium text-[var(--color-champagne-300)]">
                            {promo.period}
                          </span>
                        ) : null}
                      </p>
                      {tagline ? (
                        <p className="mt-1 text-sm text-[var(--color-golf-100)]">{tagline}</p>
                      ) : null}
                      <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-[var(--color-ivory)]/70">
                        {promo.description}
                      </p>
                    </li>
                  );
                })}
              </ul>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button asChild variant="gold" size="lg">
                  <a href={hotlineHref}>
                    <Phone aria-hidden />
                    {t.callToBook} {contact.hotline}
                  </a>
                </Button>
                <Button asChild variant="inverse-outline" size="lg">
                  <Link href={href('/khuyen-mai')}>
                    {t.seeOffers}
                    <ArrowRight aria-hidden />
                  </Link>
                </Button>
              </div>
            </div>
            <div className="relative aspect-[4/5] overflow-hidden rounded-[var(--radius-xl)] sm:aspect-[16/11] lg:aspect-[6/7]">
              <Image
                src={MEDIA.lotus.golfNight}
                alt={t.nightAlt}
                fill
                sizes="(min-width: 1024px) 45vw, 100vw"
                placeholder="blur"
                blurDataURL={BLUR_DATA_URL}
                className="object-cover object-[center_40%]"
              />
            </div>
          </div>
        </section>
      ) : null}

      {/* 5. Ưu đãi (3 mới nhất) và điểm Google */}
      <section className="section-y bg-[var(--color-lotus-white)]">
        <div className="container-lotus">
          {otherPromos.length ? (
            <>
              <SectionHeader
                eyebrow={t.promoEyebrow}
                title={t.promoTitle}
                action={
                  otherPromos.length > HOME_PROMO_LIMIT ? (
                    <Button asChild variant="outline">
                      <Link href={href('/khuyen-mai')}>
                        {t.allPromos}
                        <ArrowRight aria-hidden />
                      </Link>
                    </Button>
                  ) : undefined
                }
              />
              <PromoGrid promos={otherPromos.slice(0, HOME_PROMO_LIMIT)} lang={lang} />
            </>
          ) : null}

          <div
            className={cn(
              'flex flex-col gap-5 rounded-[var(--radius-xl)] border border-[var(--color-champagne-200)] bg-white p-6 shadow-[var(--shadow-card)] sm:flex-row sm:items-center sm:justify-between md:px-8',
              otherPromos.length && 'mt-10',
            )}
          >
            <div className="flex items-center gap-5">
              <p className="text-5xl leading-none font-semibold tracking-tight text-[var(--color-golf-900)] tabular-nums">
                {ratingScore}
              </p>
              <div>
                <p className="flex flex-col items-start gap-1 sm:flex-row sm:items-center sm:gap-3">
                  <Stars score={GOOGLE_RATING.score} />
                  <span className="text-sm font-semibold text-[var(--color-golf-900)]">
                    {t.ratingLabel}
                  </span>
                </p>
                <p className="mt-1.5 text-sm text-[var(--color-muted)]">
                  {t.ratingCount(ratingCount)}
                </p>
              </div>
            </div>
            <Button asChild variant="outline" className="self-start sm:self-auto">
              <a href={contact.mapUrl} target="_blank" rel="noopener noreferrer">
                {t.ratingCta}
                <ArrowUpRight aria-hidden />
              </a>
            </Button>
          </div>
        </div>
      </section>

      {/* 6. Liên hệ — nền ảnh phủ xanh đậm như cuối trang Về chúng tôi */}
      <section className="relative isolate overflow-hidden bg-[var(--color-golf-900)]">
        <Image
          src={MEDIA.lotus.lakeGolfers}
          alt=""
          fill
          sizes="100vw"
          className="-z-10 object-cover opacity-35"
          aria-hidden
        />
        <div
          className="absolute inset-0 -z-10 bg-gradient-to-r from-[var(--color-golf-900)] via-[var(--color-golf-900)]/90 to-[var(--color-golf-900)]/60"
          aria-hidden
        />
        <div className="container-lotus grid gap-8 py-16 md:grid-cols-[1fr_auto] md:items-center md:py-20">
          <div>
            <span className="mb-5 block h-px w-16 bg-[var(--color-champagne-400)]" aria-hidden />
            <h2 className="text-[1.75rem] text-[var(--color-ivory)] md:text-[2.25rem] lg:text-[2.5rem]">
              {t.visitTitle}
            </h2>
            <ul className="mt-6 space-y-3 text-[var(--color-golf-100)]">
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
                <a href={hotlineHref} className="hover:text-[var(--color-ivory)]">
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
      </section>
    </>
  );
}
