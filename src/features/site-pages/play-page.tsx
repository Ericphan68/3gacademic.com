import { ArrowRight, Clock, Flag, MapPin, Users } from 'lucide-react';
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
      'Bảng giá gói 50 bóng, 100 bóng, thuê gậy và ra sân một vòng 9 hố tại Lotus Golf. Đặt lịch online không cần tài khoản, thanh toán tại quầy.',
    keywords: ['sân golf 9 hố', 'gói bóng tập golf', 'thuê gậy golf', 'Lotus Golf'],
    eyebrow: 'Chơi golf',
    title: 'Tập bóng và ra sân 9 hố',
    description:
      'Chọn gói, xem giá và đặt lịch trong một phút. Không cần tài khoản — nhân viên gọi xác nhận, bạn trả tiền tại quầy.',
    breadcrumb: 'Chơi golf',
    bookNow: 'Đặt lịch ngay',
    pricesEyebrow: 'Bảng giá',
    pricesTitle: 'Các gói chơi golf',
    pricesDescription: 'Giá tính theo mỗi người.',
    courseEyebrow: 'Giới thiệu sân',
    courseTitle: 'Sân golf 9 hố giữa thành phố',
    courseDescription:
      'Đủ thử thách cho golfer quen sân, đủ thân thiện cho người lần đầu cầm gậy. Caddie và nhân viên luôn sẵn sàng hướng dẫn.',
    highlights: [
      { title: '9 hố', text: 'Một vòng trọn vẹn trong khoảng 2 – 2,5 giờ.' },
      {
        title: 'Tee dài & Tee ngắn',
        text: 'Tee ngắn nhẹ nhàng cho người mới, tee dài cho golfer đã quen sân.',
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
      'Prices for 50-ball and 100-ball buckets, club rental and 9-hole rounds at Lotus Golf. Book online with no account needed and pay at the counter.',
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
    pricesDescription: 'All prices are per person.',
    courseEyebrow: 'The course',
    courseTitle: 'A 9-hole course in the heart of the city',
    courseDescription:
      'Challenging enough for seasoned golfers, friendly enough for first-timers. Our caddies and staff are always on hand to help.',
    highlights: [
      { title: '9 holes', text: 'A full round takes about 2 – 2.5 hours.' },
      {
        title: 'Long & short tees',
        text: 'Easy-going short tees for beginners, long tees for experienced golfers.',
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
      'Lotus Golf의 연습볼 50개·100개 패키지, 클럽 대여, 9홀 라운드 요금을 안내해 드립니다. 회원가입 없이 온라인으로 예약하고 현장에서 결제하세요.',
    keywords: ['9홀 골프장', '골프 연습볼', '골프 클럽 대여', '호치민 골프', 'Lotus Golf'],
    eyebrow: '골프 플레이',
    title: '드라이빙 레인지와 9홀 라운드',
    description:
      '패키지를 고르고 요금을 확인한 뒤 1분 만에 예약하세요. 회원가입은 필요 없습니다. 직원이 전화로 확인해 드리며, 결제는 현장 카운터에서 하시면 됩니다.',
    breadcrumb: '골프 플레이',
    bookNow: '지금 예약',
    pricesEyebrow: '요금 안내',
    pricesTitle: '골프 패키지',
    pricesDescription: '모든 요금은 1인 기준입니다.',
    courseEyebrow: '코스 소개',
    courseTitle: '도심 속 9홀 골프 코스',
    courseDescription:
      '구력 있는 골퍼에게는 적당한 도전을, 처음 클럽을 잡는 분께는 편안한 라운드를 선사합니다. 캐디와 직원이 언제든 친절하게 안내해 드립니다.',
    highlights: [
      { title: '9홀', text: '한 라운드에 약 2~2.5시간이 소요됩니다.' },
      {
        title: '롱 티 & 숏 티',
        text: '초보자는 부담 없는 숏 티에서, 경험 있는 골퍼는 롱 티에서 플레이하세요.',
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
      </Section>

      <Section tone="surface" id="gioi-thieu-san" className="scroll-mt-20">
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
