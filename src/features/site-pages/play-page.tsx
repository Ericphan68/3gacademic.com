import { ArrowRight, Clock, Flag, ImageIcon, MapPin, Users } from 'lucide-react';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';

import { PageHero } from '@/components/common/page-hero';
import { Section, SectionHeader } from '@/components/common/section';
import { ClubRentalCard, ServiceGrid } from '@/components/services/catalog-blocks';
import { Button } from '@/components/ui/button';
import { BLUR_DATA_URL, MEDIA } from '@/constants/media';
import { visibleServices } from '@/data/catalog';
import { localePath, type SiteLang } from '@/lib/i18n/site';
import { localizeCatalog } from '@/lib/i18n/translate-catalog';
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
    bookNow: 'Đặt lịch ngay',
    pricesEyebrow: 'Bảng giá',
    pricesTitle: 'Các gói chơi golf',
    pricesDescription: 'Áp dụng từ 15/11/2026. Giá bóng tập và ra sân tính theo mỗi người.',
    posterLink: 'Xem bảng giá dạng ảnh',
    memberEyebrow: 'Gói hội viên',
    memberTitle: 'Chơi nhiều buổi, giá tốt hơn',
    memberDescription:
      'Mua gói tại quầy rồi dùng trong thời hạn của gói. Gọi hoặc nhắn Zalo để được tư vấn gói phù hợp.',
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
    bookNow: 'Book now',
    pricesEyebrow: 'Prices',
    pricesTitle: 'Golf packages',
    pricesDescription:
      'Effective from 15/11/2026. Practice balls and rounds are priced per person.',
    posterLink: 'View the price list as an image',
    memberEyebrow: 'Memberships',
    memberTitle: 'Play more often for less',
    memberDescription:
      'Buy a package at the counter and use it within its validity period. Call or message us on Zalo and we will help you choose.',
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
    bookNow: '지금 예약',
    pricesEyebrow: '요금 안내',
    pricesTitle: '골프 패키지',
    pricesDescription: '2026년 11월 15일부터 적용. 연습볼과 라운드 요금은 1인 기준입니다.',
    posterLink: '요금표 이미지로 보기',
    memberEyebrow: '회원 패키지',
    memberTitle: '자주 칠수록 더 합리적으로',
    memberDescription:
      '카운터에서 패키지를 구매하신 뒤 유효기간 내에 이용하세요. 전화나 Zalo로 문의하시면 맞는 패키지를 안내해 드립니다.',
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
  const callHref = `tel:${contact.hotline.replace(/\s/g, '')}`;

  return (
    <>
      <PageHero
        lang={lang}
        eyebrow={t.eyebrow}
        title={t.title}
        description={t.description}
        image={MEDIA.hero.home}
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

      <Section>
        <SectionHeader
          eyebrow={t.pricesEyebrow}
          title={t.pricesTitle}
          description={t.pricesDescription}
        />
        <ServiceGrid services={play} lang={lang} />
        <div className="mt-5">
          <ClubRentalCard clubRental={catalog.clubRental} lang={lang} />
        </div>
        <a
          href={PRICE_POSTER}
          target="_blank"
          rel="noopener"
          className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-[var(--color-accent)] hover:underline"
        >
          <ImageIcon className="size-4" aria-hidden />
          {t.posterLink}
        </a>
      </Section>

      {members.length ? (
        <Section tone="surface" id="goi-hoi-vien" className="scroll-mt-20">
          <SectionHeader
            eyebrow={t.memberEyebrow}
            title={t.memberTitle}
            description={t.memberDescription}
          />
          <ServiceGrid
            services={members}
            lang={lang}
            callHref={callHref}
            consultHref={contact.zalo || undefined}
          />
          <p className="mt-5 rounded-[var(--radius-lg)] border border-[var(--color-champagne-200)] bg-[var(--color-champagne-50)] p-4 text-sm">
            {t.memberNote}
          </p>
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
