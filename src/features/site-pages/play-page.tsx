import {
  ArrowRight,
  Check,
  Clock,
  Crown,
  Flag,
  Gift,
  ImageIcon,
  MapPin,
  MessageCircle,
  Phone,
  Users,
} from 'lucide-react';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';

import { PageHero } from '@/components/common/page-hero';
import { Section, SectionHeader } from '@/components/common/section';
import { bookingHref } from '@/components/services/catalog-blocks';
import { CoursePriceBoard, type CourseCardView } from '@/components/services/course-price-board';
import { Button } from '@/components/ui/button';
import { BLUR_DATA_URL, MEDIA } from '@/constants/media';
import { visibleServices, type ServiceItem } from '@/data/catalog';
import { localePath, type SiteLang } from '@/lib/i18n/site';
import { localizeCatalog, priceTextFor } from '@/lib/i18n/translate-catalog';
import { cn } from '@/lib/utils';
import { buildMetadata } from '@/lib/seo';
import { getCatalog } from '@/server/services/serviceCatalogService';
import { getContactSettings } from '@/server/services/settingsService';

const T = {
  vi: {
    metaTitle: 'Chơi golf — Gói bóng tập, thuê gậy, ra sân 9 hố',
    metaDescription:
      'Bảng giá bóng tập, thẻ 1.000 bóng, ra sân 9 hố ngày thường và cuối tuần, Golden Hour và các gói hội viên tại Lotus Golf. Đặt lịch online không cần tài khoản, thanh toán tại quầy.',
    keywords: [
      'sân golf 9 hố',
      'gói bóng tập golf',
      'gói hội viên golf',
      'thuê gậy golf',
      'Lotus Golf',
    ],
    eyebrow: 'Chơi golf',
    title: 'Tập bóng và ra sân 9 hố',
    description:
      'Chọn gói, xem giá và đặt lịch trong một phút. Không cần tài khoản — nhân viên gọi xác nhận, bạn trả tiền tại quầy.',
    breadcrumb: 'Chơi golf',
    bannerAlt:
      'Ba golfer Lotus Golf trên green lúc hoàng hôn, phía xa là đường chân trời thành phố',
    bookNow: 'Đặt lịch ngay',
    pricesEyebrow: 'Bảng giá · từ 15/11/2026',
    pricesTitle: 'Chọn cách bạn ra sân',
    pricesDescription:
      'Một vòng 9 hố giữa thành phố, giá tính theo mỗi người. Đặt trước để giữ giờ đẹp, thanh toán tại quầy.',
    posterLink: 'Xem bảng giá dạng ảnh',
    dayGroup: 'Chọn ngày chơi',
    weekday: 'Thứ 2 – Thứ 6',
    weekend: 'Thứ 7 – Chủ nhật',
    bestValue: 'Đáng giá nhất',
    weekdayOnly: 'Chỉ Thứ 2 – Thứ 6',
    groupPrice: (n: number, price: string) => `Chỉ ${price}/người khi đi ${n}`,
    clubRentalFact: (price: string, unit: string) => `Thuê gậy ${price} / ${unit}`,
    noAccount: 'Không cần tài khoản, nhân viên gọi xác nhận',
    practiceEyebrow: 'Sân tập',
    practiceTitle: 'Luyện bóng mỗi ngày',
    practiceDescription:
      'Khởi động trước khi ra sân hoặc tập riêng. Thẻ 1.000 bóng dùng lâu dài và được tặng thêm một vòng 9 hố.',
    perBall: (price: string) => `${price} / bóng`,
    giftValue: (price: string) => `Tặng 1 vòng 9 hố, trị giá ${price}`,
    bookShort: 'Đặt',
    balls: 'bóng',
    giftBadge: 'Tặng vòng golf',
    practiceImageAlt: 'Golfer tập swing trên thảm cỏ ở sân tập Lotus Golf',
    clubRental: 'Thuê gậy',
    memberEyebrow: 'Gói hội viên',
    memberTitle: 'Chơi nhiều buổi, giá tốt hơn',
    memberDescription:
      'Mua gói tại quầy rồi dùng trong thời hạn của gói. Càng nhiều buổi, giá mỗi buổi càng rẻ.',
    perSession: 'buổi',
    sessionsTotal: (price: string, n: number) => `${price} · ${n} buổi`,
    bestSaving: 'Tiết kiệm nhất',
    saveVs: (pct: number, base: string) => `Rẻ hơn ${pct}% mỗi buổi so với ${base}`,
    callToJoin: 'Gọi đăng ký',
    consultZalo: 'Tư vấn qua Zalo',
    vipEyebrow: 'Hạng cao nhất',
    memberNote:
      'Phụ thu cuối tuần: 100.000đ/vòng. Áp dụng cho tất cả gói Combo và Member 10, 15, 20, 30 buổi, bao gồm buổi tặng.',
    courseEyebrow: 'Giới thiệu sân',
    courseTitle: 'Sân golf 9 hố giữa thành phố',
    courseDescription:
      'Đủ thử thách cho golfer quen sân, đủ thân thiện cho người lần đầu cầm gậy. Caddie và nhân viên luôn sẵn sàng hướng dẫn.',
    highlights: [
      { title: '9 hố', text: 'Một vòng trọn vẹn trong khoảng 2 – 2,5 giờ.' },
      {
        title: 'Cho mọi trình độ',
        text: 'Người mới và golfer quen sân đều chơi thoải mái trên cùng một sân 9 hố.',
      },
      {
        title: 'Sân tập bóng',
        text: 'Khu đánh bóng để khởi động trước khi ra sân hoặc tập riêng.',
      },
    ],
    openHours: (hours: string) => `Mở cửa ${hours}`,
    imageAlt: 'Sân tập bóng nhìn ra hồ tại Lotus Golf',
  },
  en: {
    metaTitle: 'Play golf — Practice buckets, club rental & 9-hole rounds',
    metaDescription:
      'Prices for practice balls, the 1,000-ball card, weekday and weekend 9-hole rounds, Golden Hour and membership packages at Lotus Golf. Book online with no account needed and pay at the counter.',
    keywords: [
      '9-hole golf course',
      'golf practice balls',
      'golf club rental',
      'Ho Chi Minh City golf',
      'Lotus Golf',
    ],
    eyebrow: 'Play golf',
    title: 'Driving range and 9-hole rounds',
    description:
      'Pick a package, check the price and book in a minute. No account needed — our staff will call to confirm and you pay at the counter.',
    breadcrumb: 'Play golf',
    bannerAlt:
      'Three Lotus Golf players on the green at sunset, with the city skyline in the distance',
    bookNow: 'Book now',
    pricesEyebrow: 'Prices · from 15/11/2026',
    pricesTitle: 'Choose how you play',
    pricesDescription:
      'A 9-hole round in the heart of the city, priced per person. Book ahead to secure the best tee times and pay at the counter.',
    posterLink: 'View the price list as an image',
    dayGroup: 'Choose your day',
    weekday: 'Mon – Fri',
    weekend: 'Sat – Sun',
    bestValue: 'Best value',
    weekdayOnly: 'Mon – Fri only',
    groupPrice: (n: number, price: string) => `Only ${price} per person in a group of ${n}`,
    clubRentalFact: (price: string, unit: string) => `Club rental ${price} / ${unit}`,
    noAccount: 'No account needed — our staff call to confirm',
    practiceEyebrow: 'Driving range',
    practiceTitle: 'Practise every day',
    practiceDescription:
      'Warm up before your round or practise on its own. The 1,000-ball card lasts and comes with a free 9-hole round.',
    perBall: (price: string) => `${price} / ball`,
    giftValue: (price: string) => `Includes a free 9-hole round worth ${price}`,
    bookShort: 'Book',
    balls: 'balls',
    giftBadge: 'Free round',
    practiceImageAlt: 'A golfer practising a swing on the grass at the Lotus Golf range',
    clubRental: 'Club rental',
    memberEyebrow: 'Memberships',
    memberTitle: 'Play more often for less',
    memberDescription:
      'Buy a package at the counter and use it within its validity period. The more sessions, the less each one costs.',
    perSession: 'session',
    sessionsTotal: (price: string, n: number) => `${price} · ${n} sessions`,
    bestSaving: 'Best saving',
    saveVs: (pct: number, base: string) => `${pct}% less per session than ${base}`,
    callToJoin: 'Call to sign up',
    consultZalo: 'Ask us on Zalo',
    vipEyebrow: 'Top tier',
    memberNote:
      'Weekend surcharge: 100,000đ per round, for all Combo and Member 10, 15, 20 and 30-session packages, including free sessions.',
    courseEyebrow: 'The course',
    courseTitle: 'A 9-hole course in the heart of the city',
    courseDescription:
      'Challenging enough for seasoned golfers, friendly enough for first-timers. Our caddies and staff are always on hand to help.',
    highlights: [
      { title: '9 holes', text: 'A full round takes about 2 – 2.5 hours.' },
      {
        title: 'For every level',
        text: 'Beginners and regulars alike enjoy the same 9-hole course.',
      },
      {
        title: 'Driving range',
        text: 'A hitting area to warm up before your round or practise on its own.',
      },
    ],
    openHours: (hours: string) => `Open ${hours}`,
    imageAlt: 'Driving range overlooking the lake at Lotus Golf',
  },
  ko: {
    metaTitle: '골프 플레이 — 연습볼 패키지, 클럽 대여, 9홀 라운드',
    metaDescription:
      'Lotus Golf의 연습볼, 1,000개 카드, 평일·주말 9홀 라운드, 골든 아워, 회원 패키지 요금을 안내해 드립니다. 회원가입 없이 온라인으로 예약하고 현장에서 결제하세요.',
    keywords: ['9홀 골프장', '골프 연습볼', '골프 클럽 대여', '호치민 골프', 'Lotus Golf'],
    eyebrow: '골프 플레이',
    title: '드라이빙 레인지와 9홀 라운드',
    description:
      '패키지를 고르고 요금을 확인한 뒤 1분 만에 예약하세요. 회원가입은 필요 없습니다. 직원이 전화로 확인해 드리며, 결제는 현장 카운터에서 하시면 됩니다.',
    breadcrumb: '골프 플레이',
    bannerAlt: '해 질 녘 그린 위의 Lotus Golf 골퍼 세 명, 멀리 보이는 도시 스카이라인',
    bookNow: '지금 예약',
    pricesEyebrow: '요금 안내 · 2026년 11월 15일부터',
    pricesTitle: '라운드 방식을 선택하세요',
    pricesDescription:
      '도심 속 9홀 라운드, 요금은 1인 기준입니다. 원하는 시간을 미리 예약하시고 결제는 현장 카운터에서 하시면 됩니다.',
    posterLink: '요금표 이미지로 보기',
    dayGroup: '이용 요일 선택',
    weekday: '월 – 금',
    weekend: '토 – 일',
    bestValue: '최고의 가치',
    weekdayOnly: '월 – 금 전용',
    groupPrice: (n: number, price: string) => `${n}인 이용 시 1인 ${price}`,
    clubRentalFact: (price: string, unit: string) => `클럽 대여 ${price} / ${unit}`,
    noAccount: '회원가입 없이 예약, 직원이 전화로 확인',
    practiceEyebrow: '드라이빙 레인지',
    practiceTitle: '매일 연습하기',
    practiceDescription:
      '라운드 전 몸풀기나 개별 연습에 좋습니다. 1,000개 카드는 오래 쓰실 수 있고 9홀 라운드 1회가 무료로 포함됩니다.',
    perBall: (price: string) => `개당 ${price}`,
    giftValue: (price: string) => `${price} 상당의 9홀 라운드 1회 무료`,
    bookShort: '예약',
    balls: '개',
    giftBadge: '라운드 무료',
    practiceImageAlt: 'Lotus Golf 연습장 잔디 위에서 스윙 연습하는 골퍼',
    clubRental: '클럽 대여',
    memberEyebrow: '회원 패키지',
    memberTitle: '자주 칠수록 더 합리적으로',
    memberDescription:
      '카운터에서 패키지를 구매하신 뒤 유효기간 내에 이용하세요. 횟수가 많을수록 1회 요금이 낮아집니다.',
    perSession: '회',
    sessionsTotal: (price: string, n: number) => `${price} · ${n}회`,
    bestSaving: '최대 절약',
    saveVs: (pct: number, base: string) => `${base} 대비 1회당 ${pct}% 절약`,
    callToJoin: '전화 신청',
    consultZalo: 'Zalo 상담',
    vipEyebrow: '최상위 등급',
    memberNote:
      '주말 추가 요금: 라운드당 100,000동. 콤보·멤버 10, 15, 20, 30회 패키지 전체(무료 추가분 포함)에 적용됩니다.',
    courseEyebrow: '코스 소개',
    courseTitle: '도심 속 9홀 골프 코스',
    courseDescription:
      '구력 있는 골퍼에게는 적당한 도전을, 처음 클럽을 잡는 분께는 편안한 라운드를 선사합니다. 캐디와 직원이 언제든 친절하게 안내해 드립니다.',
    highlights: [
      { title: '9홀', text: '한 라운드에 약 2~2.5시간이 소요됩니다.' },
      {
        title: '모든 실력에 맞게',
        text: '초보자와 경험 있는 골퍼 모두 같은 9홀 코스를 편하게 즐길 수 있습니다.',
      },
      {
        title: '드라이빙 레인지',
        text: '라운드 전 몸풀기나 개별 연습을 위한 타석이 마련되어 있습니다.',
      },
    ],
    openHours: (hours: string) => `영업시간 ${hours}`,
    imageAlt: '호수가 보이는 Lotus Golf 연습장',
  },
} satisfies Record<SiteLang, unknown>;

const HIGHLIGHT_ICONS = [Flag, Users, MapPin];

/** Ảnh bảng giá gốc (áp dụng từ 15/11/2026). */
const PRICE_POSTER = '/images/promos/bang-gia-golf-2026-11.jpg';

/** Ra sân ngày thường và cuối tuần gộp thành một thẻ có nút gạt ngày. */
const COURSE_WEEKDAY_ID = 'ra-san-ngay-thuong';
const COURSE_WEEKEND_ID = 'ra-san-cuoi-tuan';
/** Các gói ra sân khác (hiện trong khối nền xanh). Gói chơi còn lại vào danh sách sân tập. */
const COURSE_IDS = ['golden-hour', 'ra-san-tee-ngan'];
/** Gói chỉ áp dụng ngày thường. */
const WEEKDAY_ONLY_IDS = ['golden-hour'];
/** Gói được làm nổi bật với nhãn "Đáng giá nhất". */
const BEST_VALUE_ID = 'golden-hour';
const GIFT_ROUND_ID = 'the-1000-bong';

/** "Một vòng 9 hố ngày thường. Từ vòng 2…" → từng ý một, bỏ dấu chấm cuối. */
const toBullets = (text: string) =>
  text
    .split(/(?<=\.)\s+/)
    .map((part) => part.trim().replace(/\.$/, ''))
    .filter(Boolean);

/** Số bóng trong tên gói tiếng Việt: "Gói 50 bóng tập" → 50, "Thẻ 1.000 bóng" → 1000. */
const ballCount = (vi?: ServiceItem) => {
  const match = vi?.name.match(/([\d.]+)\s*bóng/i);
  return match ? Number(match[1].replace(/\./g, '')) : 0;
};

/** Tổng số buổi của gói hội viên: "(tổng 17 buổi)" nếu có tặng, không thì số trong tên. */
const sessionCount = (vi?: ServiceItem) => {
  const match = vi?.description.match(/tổng\s+(\d+)\s*buổi/i) ?? vi?.name.match(/(\d+)\s*buổi/i);
  return match ? Number(match[1]) : 0;
};

export function playMetadata(lang: SiteLang): Metadata {
  const t = T[lang];
  return buildMetadata({
    lang,
    title: t.metaTitle,
    description: t.metaDescription,
    path: '/choi-golf',
    image: MEDIA.hero.home,
    keywords: t.keywords,
  });
}

export async function PlayPage({ lang }: { lang: SiteLang }) {
  const t = T[lang];
  const href = (path: string) => localePath(lang, path);
  const [rawCatalog, contact] = await Promise.all([getCatalog(), getContactSettings()]);
  const catalog = localizeCatalog(rawCatalog, lang);
  const play = visibleServices(catalog, 'play');
  const members = visibleServices(catalog, 'member');
  const viById = new Map(rawCatalog.services.map((service) => [service.id, service]));
  const callHref = `tel:${contact.hotline.replace(/\s/g, '')}`;
  const price = (value: number) => priceTextFor(lang, value);

  const dayView = (service: ServiceItem) => ({
    id: service.id,
    price: price(service.price),
    unit: service.unit,
    duration: service.duration,
    note:
      service.freeEvery && service.freeEvery > 1 && service.price
        ? t.groupPrice(
            service.freeEvery,
            price(Math.round((service.price * (service.freeEvery - 1)) / service.freeEvery)),
          )
        : undefined,
    bullets: toBullets(service.description),
    href: bookingHref(service.id, lang),
  });

  // --- Khối ra sân (nền xanh)
  const weekdayRound = play.find((s) => s.id === COURSE_WEEKDAY_ID);
  const weekendRound = play.find((s) => s.id === COURSE_WEEKEND_ID);
  const courseCards: CourseCardView[] = [];
  if (weekdayRound) {
    courseCards.push({
      name: weekendRound ? weekdayRound.name.split(' · ')[0] : weekdayRound.name,
      weekday: dayView(weekdayRound),
      weekend: weekendRound ? dayView(weekendRound) : undefined,
    });
  } else if (weekendRound) {
    courseCards.push({ name: weekendRound.name, weekday: dayView(weekendRound) });
  }
  for (const service of play.filter((s) => COURSE_IDS.includes(s.id))) {
    const featured = service.id === BEST_VALUE_ID || Boolean(service.featured);
    const card: CourseCardView = {
      name: service.name,
      featured,
      badge: featured ? t.bestValue : undefined,
      weekdayOnly: WEEKDAY_ONLY_IDS.includes(service.id),
      weekday: dayView(service),
    };
    // Thẻ nổi bật đứng sau thẻ ra sân thường cho mắt đi từ trái sang phải tới điểm nhấn.
    courseCards.push(card);
  }
  const compactCourse = courseCards.length <= 2;

  // --- Sân tập: các gói chơi còn lại
  const practice = play.filter(
    (s) => s.id !== COURSE_WEEKDAY_ID && s.id !== COURSE_WEEKEND_ID && !COURSE_IDS.includes(s.id),
  );

  // --- Hội viên: thang giá theo buổi + gói VIP
  const ladder = members
    .map((service) => {
      const sessions = sessionCount(viById.get(service.id));
      return { service, sessions, perSession: sessions ? service.price / sessions : 0 };
    })
    .filter((m) => m.sessions && m.service.price);
  const vipPackages = members.filter((s) => !ladder.some((m) => m.service.id === s.id));
  const baseRung = ladder[0];
  const bestRung =
    ladder.length > 1 ? ladder.reduce((a, b) => (b.perSession < a.perSession ? b : a)) : undefined;

  return (
    <>
      <PageHero
        lang={lang}
        eyebrow={t.eyebrow}
        title={t.title}
        description={t.description}
        image={MEDIA.hero.home}
        banner={{ src: MEDIA.lotus.playBanner, width: 2000, height: 667, alt: t.bannerAlt }}
        breadcrumbs={[{ label: t.breadcrumb }]}
        actions={
          <Button asChild variant="gold" size="lg">
            <Link href={href('/dat-lich')}>
              {t.bookNow}
              <ArrowRight aria-hidden />
            </Link>
          </Button>
        }
      />

      {courseCards.length ? (
        <section
          id="bang-gia"
          className="section-y scroll-mt-20 bg-[var(--color-golf-900)] text-[var(--color-ivory)]"
        >
          <div
            className={cn(
              'container-lotus grid gap-10',
              compactCourse &&
                'lg:grid-cols-[minmax(0,5fr)_minmax(0,8fr)] lg:items-center lg:gap-14',
            )}
          >
            <div className="max-w-xl">
              <p className="eyebrow mb-4 text-[var(--color-champagne-300)]">{t.pricesEyebrow}</p>
              <h2 className="text-4xl text-[var(--color-ivory)] md:text-5xl lg:text-[3.5rem] lg:leading-[1.05]">
                {t.pricesTitle}
              </h2>
              <p className="mt-5 text-[17px] leading-relaxed text-[var(--color-champagne-100)]/80">
                {t.pricesDescription}
              </p>
              <ul className="mt-8 space-y-3 text-[15px] text-[var(--color-ivory)]/90">
                {catalog.clubRental.visible ? (
                  <li id="thue-gay" className="flex scroll-mt-28 gap-3">
                    <Check
                      className="mt-0.5 size-4 shrink-0 text-[var(--color-champagne-300)]"
                      aria-hidden
                    />
                    {t.clubRentalFact(price(catalog.clubRental.price), catalog.clubRental.unit)}
                  </li>
                ) : null}
                <li className="flex gap-3">
                  <Clock
                    className="mt-0.5 size-4 shrink-0 text-[var(--color-champagne-300)]"
                    aria-hidden
                  />
                  {t.openHours(contact.openHours)}
                </li>
                <li className="flex gap-3">
                  <Check
                    className="mt-0.5 size-4 shrink-0 text-[var(--color-champagne-300)]"
                    aria-hidden
                  />
                  {t.noAccount}
                </li>
              </ul>
              <a
                href={PRICE_POSTER}
                target="_blank"
                rel="noopener"
                className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-[var(--color-champagne-300)] hover:underline"
              >
                <ImageIcon className="size-4" aria-hidden />
                {t.posterLink}
              </a>
            </div>
            <CoursePriceBoard
              cards={courseCards}
              labels={{
                dayGroup: t.dayGroup,
                weekday: t.weekday,
                weekend: t.weekend,
                book: t.bookNow,
                weekdayOnly: t.weekdayOnly,
              }}
            />
          </div>
        </section>
      ) : null}

      {practice.length ? (
        <Section id="san-tap" className="scroll-mt-20">
          <div className="grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,8fr)] lg:gap-14">
            <div className="flex flex-col">
              <SectionHeader
                eyebrow={t.practiceEyebrow}
                title={t.practiceTitle}
                description={t.practiceDescription}
                className="mb-8 md:mb-8"
              />
              <div className="relative aspect-[4/3] overflow-hidden rounded-[var(--radius-2xl)] lg:aspect-auto lg:min-h-[18rem] lg:flex-1">
                <Image
                  src={MEDIA.lotus.practice}
                  alt={t.practiceImageAlt}
                  fill
                  sizes="(min-width: 1024px) 38vw, 100vw"
                  placeholder="blur"
                  blurDataURL={BLUR_DATA_URL}
                  className="object-cover"
                />
              </div>
            </div>
            <ul className="flex flex-col gap-5">
              {practice.map((service) => {
                const balls = ballCount(viById.get(service.id));
                const gift =
                  service.id === GIFT_ROUND_ID && weekdayRound
                    ? t.giftValue(price(weekdayRound.price))
                    : null;
                const featured = Boolean(gift) || Boolean(service.featured);
                return (
                  <li
                    key={service.id}
                    id={service.id}
                    className={cn(
                      'relative grid scroll-mt-28 grid-cols-[auto_minmax(0,1fr)] items-center gap-x-5 gap-y-5 rounded-[var(--radius-xl)] p-5 transition duration-300 hover:-translate-y-0.5 sm:grid-cols-[auto_minmax(0,1fr)_auto] sm:p-6',
                      featured
                        ? 'border-2 border-[var(--color-champagne-300)] bg-[var(--color-golf-900)] text-[var(--color-ivory)] shadow-[var(--shadow-lift)]'
                        : 'border border-[var(--color-border)] bg-[var(--color-surface-raised)] shadow-[var(--shadow-card)] hover:shadow-[var(--shadow-lift)]',
                    )}
                  >
                    {/* Số bóng thật to: nhìn là biết gói nào nhiều hơn. */}
                    <div
                      className={cn(
                        'flex size-20 flex-col items-center justify-center rounded-[var(--radius-lg)] sm:size-24',
                        featured
                          ? 'bg-[var(--color-champagne-300)] text-[var(--color-golf-900)]'
                          : 'bg-[var(--color-golf-50)] text-[var(--color-golf-700)]',
                      )}
                      aria-hidden
                    >
                      {balls ? (
                        <>
                          <span className="font-[family-name:var(--font-display)] text-2xl leading-none tabular-nums sm:text-3xl">
                            {new Intl.NumberFormat(lang === 'vi' ? 'vi-VN' : 'en-US').format(balls)}
                          </span>
                          <span className="mt-1 text-xs font-semibold tracking-wider uppercase">
                            {t.balls}
                          </span>
                        </>
                      ) : (
                        <Flag className="size-7" />
                      )}
                    </div>

                    <div>
                      {featured ? (
                        <span className="mb-2 inline-flex items-center gap-1.5 rounded-full bg-[var(--color-champagne-300)]/15 px-3 py-0.5 text-xs font-semibold text-[var(--color-champagne-200)]">
                          <Gift className="size-3.5" aria-hidden />
                          {t.giftBadge}
                        </span>
                      ) : null}
                      <h3
                        className={cn(
                          'text-xl md:text-2xl',
                          featured && 'text-[var(--color-ivory)]',
                        )}
                      >
                        {service.name}
                      </h3>
                      <p
                        className={cn(
                          'mt-1 text-[15px] leading-relaxed',
                          featured
                            ? 'text-[var(--color-champagne-100)]/85'
                            : 'text-[var(--color-muted)]',
                        )}
                      >
                        {gift ?? service.description}
                      </p>
                    </div>

                    <div className="col-span-2 flex items-center justify-between gap-4 sm:col-span-1 sm:flex-col sm:items-end sm:justify-center sm:gap-3">
                      <div className="sm:text-right">
                        <p
                          className={cn(
                            'font-[family-name:var(--font-display)] text-3xl leading-none tabular-nums md:text-4xl',
                            featured
                              ? 'text-[var(--color-champagne-200)]'
                              : 'text-[var(--color-accent)]',
                          )}
                        >
                          {price(service.price)}
                        </p>
                        <p
                          className={cn(
                            'mt-1.5 text-sm',
                            featured
                              ? 'text-[var(--color-champagne-100)]/75'
                              : 'text-[var(--color-muted)]',
                          )}
                        >
                          {balls && service.price
                            ? t.perBall(price(Math.round(service.price / balls)))
                            : `/ ${service.unit}`}
                        </p>
                      </div>
                      <Button
                        asChild
                        variant={featured ? 'gold' : 'accent'}
                        className="shrink-0 rounded-full px-6"
                      >
                        <Link href={bookingHref(service.id, lang)}>
                          {t.bookShort}
                          <ArrowRight aria-hidden />
                        </Link>
                      </Button>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </Section>
      ) : null}

      {members.length ? (
        <Section tone="ivory" id="goi-hoi-vien" className="scroll-mt-20">
          <SectionHeader
            eyebrow={t.memberEyebrow}
            title={t.memberTitle}
            description={t.memberDescription}
          />
          {ladder.length ? (
            <div
              className={cn(
                'grid gap-5 sm:grid-cols-2',
                ladder.length % 4 === 0 ? 'lg:grid-cols-4' : 'lg:grid-cols-3',
              )}
            >
              {ladder.map(({ service, sessions, perSession }) => {
                const best = bestRung?.service.id === service.id;
                const saving =
                  baseRung && baseRung !== bestRung && service.id !== baseRung.service.id
                    ? Math.round((1 - perSession / baseRung.perSession) * 100)
                    : 0;
                return (
                  <article
                    key={service.id}
                    id={service.id}
                    className={cn(
                      'flex scroll-mt-28 flex-col rounded-[var(--radius-xl)] bg-[var(--color-surface-raised)] p-6',
                      best
                        ? 'border-2 border-[var(--color-champagne-400)] shadow-[var(--shadow-card)]'
                        : 'border border-[var(--color-border)]',
                    )}
                  >
                    <div className="flex min-h-7 flex-wrap items-center justify-between gap-2">
                      <h3 className="text-xl">{service.name}</h3>
                      {best ? (
                        <span className="rounded-full bg-[var(--color-champagne-300)] px-3 py-0.5 text-xs font-semibold text-[var(--color-golf-900)]">
                          {t.bestSaving}
                        </span>
                      ) : null}
                    </div>
                    <p className="mt-5 leading-none">
                      <span className="font-[family-name:var(--font-display)] text-4xl text-[var(--color-accent)] tabular-nums">
                        {price(Math.round(perSession / 1000) * 1000)}
                      </span>
                      <span className="ml-1 text-sm text-[var(--color-muted)]">
                        / {t.perSession}
                      </span>
                    </p>
                    <p className="mt-3 text-[15px] font-medium">
                      {t.sessionsTotal(price(service.price), sessions)}
                    </p>
                    <ul className="mt-4 flex-1 space-y-2 text-sm text-[var(--color-muted)]">
                      {service.duration ? (
                        <li className="flex gap-2">
                          <Clock
                            className="mt-0.5 size-4 shrink-0 text-[var(--color-accent)]"
                            aria-hidden
                          />
                          {service.duration}
                        </li>
                      ) : null}
                      {toBullets(service.description).map((bullet) => (
                        <li key={bullet} className="flex gap-2">
                          <Check
                            className="mt-0.5 size-4 shrink-0 text-[var(--color-accent)]"
                            aria-hidden
                          />
                          {bullet}
                        </li>
                      ))}
                    </ul>
                    {saving > 0 ? (
                      <p className="mt-4 rounded-[var(--radius-md)] bg-[var(--color-golf-50)] px-3 py-2 text-sm font-medium text-[var(--color-golf-700)]">
                        {t.saveVs(saving, baseRung.service.name)}
                      </p>
                    ) : null}
                    <Button
                      asChild
                      variant={best ? 'accent' : 'outline'}
                      className="mt-5 rounded-full"
                    >
                      <a href={callHref}>
                        <Phone aria-hidden />
                        {t.callToJoin}
                      </a>
                    </Button>
                  </article>
                );
              })}
            </div>
          ) : null}

          {vipPackages.map((service) => (
            <article
              key={service.id}
              id={service.id}
              className="mt-6 grid scroll-mt-28 gap-6 rounded-[var(--radius-xl)] bg-[var(--color-golf-900)] p-7 text-[var(--color-ivory)] md:grid-cols-[minmax(0,1fr)_auto] md:items-center md:p-9"
            >
              <div>
                <p className="eyebrow flex items-center gap-2 text-[var(--color-champagne-300)]">
                  <Crown className="size-4" aria-hidden />
                  {t.vipEyebrow}
                </p>
                <h3 className="mt-3 text-3xl text-[var(--color-ivory)] md:text-4xl">
                  {service.name}
                </h3>
                <ul className="mt-4 grid gap-2 text-[15px] text-[var(--color-ivory)]/90 sm:grid-cols-2">
                  {(service.duration ? [service.duration] : [])
                    .concat(
                      service.description
                        .split(/,\s*|\.\s+/)
                        .map((x) => x.trim().replace(/\.$/, ''))
                        .filter(Boolean),
                    )
                    .map((bullet) => (
                      <li key={bullet} className="flex gap-2">
                        <Check
                          className="mt-0.5 size-4 shrink-0 text-[var(--color-champagne-300)]"
                          aria-hidden
                        />
                        {bullet.charAt(0).toUpperCase() + bullet.slice(1)}
                      </li>
                    ))}
                </ul>
              </div>
              <div className="md:text-right">
                <p className="leading-none">
                  <span className="font-[family-name:var(--font-display)] text-5xl tabular-nums">
                    {price(service.price)}
                  </span>
                </p>
                {service.price ? (
                  <p className="mt-2 text-sm text-[var(--color-champagne-100)]/75">
                    / {service.unit}
                  </p>
                ) : null}
                <Button asChild variant="gold" size="lg" className="mt-5 rounded-full">
                  <a href={callHref}>
                    <Phone aria-hidden />
                    {t.callToJoin}
                  </a>
                </Button>
              </div>
            </article>
          ))}

          <div className="mt-6 flex flex-col gap-4 rounded-[var(--radius-lg)] border border-[var(--color-champagne-200)] bg-[var(--color-surface-raised)] p-5 md:flex-row md:items-center md:justify-between">
            <p className="text-sm">{t.memberNote}</p>
            {contact.zalo ? (
              <Button asChild variant="outline" className="shrink-0 rounded-full">
                <a href={contact.zalo} target="_blank" rel="noopener noreferrer">
                  <MessageCircle aria-hidden />
                  {t.consultZalo}
                </a>
              </Button>
            ) : null}
          </div>
        </Section>
      ) : null}

      <Section id="gioi-thieu-san" className="scroll-mt-20">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div>
            <SectionHeader
              eyebrow={t.courseEyebrow}
              title={t.courseTitle}
              description={t.courseDescription}
              className="mb-8 md:mb-8"
            />
            <ul className="space-y-5">
              {t.highlights.map((h, i) => {
                const Icon = HIGHLIGHT_ICONS[i] ?? Flag;
                return (
                  <li key={h.title} className="flex gap-4">
                    <Icon
                      className="mt-0.5 size-6 shrink-0 text-[var(--color-accent)]"
                      aria-hidden
                    />
                    <div>
                      <p className="font-medium">{h.title}</p>
                      <p className="text-sm text-[var(--color-muted)]">{h.text}</p>
                    </div>
                  </li>
                );
              })}
              <li className="flex gap-4">
                <Clock className="mt-0.5 size-6 shrink-0 text-[var(--color-accent)]" aria-hidden />
                <div>
                  <p className="font-medium">{t.openHours(contact.openHours)}</p>
                  <p className="text-sm text-[var(--color-muted)]">{contact.address}</p>
                </div>
              </li>
            </ul>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-[var(--radius-xl)]">
            <Image
              src={MEDIA.facility['driving-range']}
              alt={t.imageAlt}
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              placeholder="blur"
              blurDataURL={BLUR_DATA_URL}
              className="object-cover"
            />
          </div>
        </div>
      </Section>
    </>
  );
}
