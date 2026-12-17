import { ArrowRight, Cake, Clock, Phone, Users, Utensils } from 'lucide-react';
import type { Metadata } from 'next';
import Image from 'next/image';

import { PageHero } from '@/components/common/page-hero';
import { Section, SectionHeader } from '@/components/common/section';
import { MenuSection } from '@/components/services/catalog-blocks';
import { Button } from '@/components/ui/button';
import { BLUR_DATA_URL, MEDIA } from '@/constants/media';
import { ReservationForm } from '@/features/restaurant/reservation-form';
import type { SiteLang } from '@/lib/i18n/site';
import { localizeCatalog } from '@/lib/i18n/translate-catalog';
import { buildMetadata } from '@/lib/seo';
import { getCatalog } from '@/server/services/serviceCatalogService';
import { getContactSettings } from '@/server/services/settingsService';

const T = {
  vi: {
    metaTitle: 'Lotus Restaurant — Thực đơn và đặt bàn trước',
    metaDescription:
      'Lotus Restaurant — Vườn Ẩm Thực Cánh Đồng Sen tại Lotus Golf: món đồng quê, hải sản tươi sống, lẩu, mẹt heo tộc, gà thả vườn. Đặt bàn trước, đặt tiệc gia đình và công ty.',
    keywords: [
      'Lotus Restaurant',
      'Vườn Ẩm Thực Cánh Đồng Sen',
      'nhà hàng Thủ Đức',
      'đặt bàn',
      'đặt tiệc',
      'hải sản tươi sống',
    ],
    heroEyebrow: 'Lotus Restaurant',
    heroTitle: 'Vườn Ẩm Thực Cánh Đồng Sen',
    heroDescription:
      'Hương sen thanh khiết · Vị quê đẳng cấp. Món đồng quê, hải sản tươi sống, lẩu và tiệc — ngay cạnh sân golf.',
    breadcrumb: 'Nhà hàng',
    reserve: 'Đặt bàn trước',
    seeMenu: 'Xem thực đơn',
    hoursTitle: 'Giờ phục vụ',
    hoursText: (hours: string) => `Mở cửa hằng ngày ${hours}`,
    freshTitle: 'Nguyên liệu tươi mỗi sáng',
    freshText: 'Hải sản tươi sống, gà thả vườn, đặc sản đồng quê.',
    groupsTitle: 'Nhóm & gia đình',
    groupsText: 'Bàn cho nhóm bạn, gia đình, khách đi cùng golfer.',
    partiesTitle: 'Tiệc & sự kiện',
    partiesText: 'Sinh nhật, liên hoan công ty, tiệc sau giải golf.',
    imageAlt: 'Không gian nhà hàng Lotus Golf',
    aboutEyebrow: 'Giới thiệu',
    aboutTitle: 'Lánh xa phố thị, giữa cánh đồng sen',
    menuEyebrow: 'Thực đơn',
    menuTitle: 'Thực đơn Lotus Restaurant',
    menuDescription:
      'Đơn giá tính bằng VNĐ. Hải sản tươi sống và đặc sản theo thời giá được nhân viên báo giá rõ ràng trước khi chế biến.',
    menuNote: (hotline: string) =>
      `Nhận đặt tiệc gia đình, hội nghị và thiết kế thực đơn riêng theo yêu cầu. Món ghi “đặt trước” vui lòng báo trước khi đến — ghi vào ô “Yêu cầu thêm” khi đặt bàn bên dưới, hoặc gọi ${hotline}.`,
    bookEyebrow: 'Đặt bàn trước',
    bookTitle: 'Giữ chỗ trước, đến là có bàn',
    bookDescription:
      'Gửi yêu cầu giữ chỗ — nhân viên nhận thông báo ngay và gọi lại xác nhận. Bạn gọi món khi đến nhà hàng.',
    bookTip1: 'Nhóm trên 30 khách hoặc tiệc trọn gói: vui lòng gọi hotline.',
    bookTip2: 'Cần bánh, trang trí, âm thanh: ghi vào ô “Yêu cầu thêm”.',
    call: (hotline: string) => `Gọi ${hotline}`,
  },
  en: {
    metaTitle: 'Lotus Restaurant — Menu & table reservations',
    metaDescription:
      'Lotus Restaurant — the Lotus Field Culinary Garden at Lotus Golf: Vietnamese countryside dishes, live seafood, hotpots, heritage pork platters and free-range chicken. Reserve a table or book a family or company party.',
    keywords: [
      'Lotus Restaurant',
      'Lotus Field Culinary Garden',
      'Thu Duc restaurant',
      'Vietnamese restaurant Ho Chi Minh City',
      'table reservation',
      'party booking',
      'live seafood',
    ],
    heroEyebrow: 'Lotus Restaurant',
    heroTitle: 'Lotus Field Culinary Garden',
    heroDescription:
      'The pure scent of lotus · Refined countryside flavours. Vietnamese country cooking, live seafood, hotpots and parties — right beside the golf course.',
    breadcrumb: 'Restaurant',
    reserve: 'Reserve a table',
    seeMenu: 'See the menu',
    hoursTitle: 'Opening hours',
    hoursText: (hours: string) => `Open daily ${hours}`,
    freshTitle: 'Fresh ingredients every morning',
    freshText: 'Live seafood, free-range chicken and countryside specialities.',
    groupsTitle: 'Groups & families',
    groupsText: 'Tables for friends, families and guests joining golfers.',
    partiesTitle: 'Parties & events',
    partiesText: 'Birthdays, company gatherings and post-tournament dinners.',
    imageAlt: 'Inside the Lotus Golf restaurant',
    aboutEyebrow: 'About us',
    aboutTitle: 'Away from the city, amid the lotus fields',
    menuEyebrow: 'Menu',
    menuTitle: 'Lotus Restaurant menu',
    menuDescription:
      'Prices are in VND. Live seafood and market-price specialities are quoted clearly by our staff before cooking.',
    menuNote: (hotline: string) =>
      `We cater for family celebrations and conferences, and can design a set menu on request. For dishes marked “Pre-order”, please let us know before you arrive — add it to the “Special requests” box when you reserve below, or call ${hotline}.`,
    bookEyebrow: 'Reserve a table',
    bookTitle: 'Reserve ahead, your table will be ready',
    bookDescription:
      'Send a reservation request — our staff are notified straight away and will call you back to confirm. You order when you arrive at the restaurant.',
    bookTip1: 'Groups of more than 30 or all-inclusive parties: please call our hotline.',
    bookTip2: 'Need a cake, decorations or a sound system? Add it to the “Special requests” box.',
    call: (hotline: string) => `Call ${hotline}`,
  },
  ko: {
    metaTitle: 'Lotus Restaurant — 메뉴 및 테이블 사전 예약',
    metaDescription:
      'Lotus Golf 안의 연꽃 들판 미식 정원, Lotus Restaurant: 베트남 시골 요리, 활해산물, 전골, 토종돼지 모둠 플래터, 방목 토종닭 요리를 즐겨보세요. 테이블 사전 예약과 가족·회사 단체 연회 예약이 가능합니다.',
    keywords: [
      'Lotus Restaurant',
      '호치민 레스토랑',
      '투득 맛집',
      '베트남 요리',
      '테이블 예약',
      '단체 연회',
      '활해산물',
    ],
    heroEyebrow: 'Lotus Restaurant',
    heroTitle: '연꽃 들판 미식 정원',
    heroDescription:
      '맑은 연꽃 향 · 품격 있는 고향의 맛. 베트남 시골 요리, 활해산물, 전골과 연회를 골프장 바로 옆에서 즐기세요.',
    breadcrumb: '레스토랑',
    reserve: '테이블 예약하기',
    seeMenu: '메뉴 보기',
    hoursTitle: '영업시간',
    hoursText: (hours: string) => `매일 영업 ${hours}`,
    freshTitle: '매일 아침 신선한 식재료',
    freshText: '활해산물, 방목 토종닭, 베트남 시골 특산 요리.',
    groupsTitle: '단체 & 가족',
    groupsText: '친구 모임, 가족, 골퍼와 동행하신 분들을 위한 테이블을 준비해 드립니다.',
    partiesTitle: '연회 & 이벤트',
    partiesText: '생일, 회사 회식, 골프 대회 후 연회.',
    imageAlt: 'Lotus Golf 레스토랑 내부',
    aboutEyebrow: '소개',
    aboutTitle: '도심을 벗어나 연꽃 들판 한가운데로',
    menuEyebrow: '메뉴',
    menuTitle: 'Lotus Restaurant 메뉴',
    menuDescription:
      '가격은 베트남 동(VND) 기준입니다. 활해산물과 시가 특선 요리는 조리 전에 직원이 가격을 정확히 안내해 드립니다.',
    menuNote: (hotline: string) =>
      `가족 연회, 회의 행사 예약을 받으며 요청에 따라 맞춤 메뉴도 구성해 드립니다. “사전 예약”으로 표시된 메뉴는 방문 전에 미리 알려 주세요 — 아래 테이블 예약 시 “추가 요청사항”란에 적어 주시거나 ${hotline}로 전화해 주세요.`,
    bookEyebrow: '테이블 사전 예약',
    bookTitle: '미리 예약하시면 도착하자마자 바로 앉으실 수 있어요',
    bookDescription:
      '예약 요청을 보내 주시면 직원이 바로 확인하고 전화로 예약을 확정해 드립니다. 주문은 레스토랑에 도착하신 후 하시면 됩니다.',
    bookTip1: '30명 이상 단체 또는 연회 패키지는 핫라인으로 전화해 주세요.',
    bookTip2: '케이크, 장식, 음향 장비가 필요하시면 “추가 요청사항”란에 적어 주세요.',
    call: (hotline: string) => `전화 문의 ${hotline}`,
  },
} satisfies Record<SiteLang, unknown>;

export function restaurantMetadata(lang: SiteLang): Metadata {
  const t = T[lang];
  return buildMetadata({
    lang,
    title: t.metaTitle,
    description: t.metaDescription,
    path: '/nha-hang',
    image: MEDIA.hero.lounge,
    keywords: t.keywords,
  });
}

export async function RestaurantPage({ lang }: { lang: SiteLang }) {
  const t = T[lang];
  const [rawCatalog, contact] = await Promise.all([getCatalog(), getContactSettings()]);
  const catalog = localizeCatalog(rawCatalog, lang);

  const highlights = [
    { icon: Clock, title: t.hoursTitle, text: t.hoursText(contact.openHours) },
    { icon: Utensils, title: t.freshTitle, text: t.freshText },
    { icon: Users, title: t.groupsTitle, text: t.groupsText },
    { icon: Cake, title: t.partiesTitle, text: t.partiesText },
  ];

  return (
    <>
      <PageHero
        lang={lang}
        eyebrow={t.heroEyebrow}
        title={t.heroTitle}
        description={t.heroDescription}
        image={MEDIA.hero.lounge}
        breadcrumbs={[{ label: t.breadcrumb }]}
        actions={
          <>
            <Button asChild variant="gold" size="lg">
              <a href="#dat-ban">
                {t.reserve}
                <ArrowRight aria-hidden />
              </a>
            </Button>
            <Button asChild variant="inverse-outline" size="lg">
              <a href="#thuc-don">{t.seeMenu}</a>
            </Button>
          </>
        }
      />

      {/* Giới thiệu */}
      <Section id="gioi-thieu" className="scroll-mt-20">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div className="relative aspect-[4/3] overflow-hidden rounded-[var(--radius-xl)]">
            <Image
              src={MEDIA.facility.lounge}
              alt={t.imageAlt}
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              placeholder="blur"
              blurDataURL={BLUR_DATA_URL}
              className="object-cover"
            />
          </div>
          <div>
            <SectionHeader
              eyebrow={t.aboutEyebrow}
              title={t.aboutTitle}
              description={catalog.restaurant.intro}
              className="mb-8 md:mb-8"
            />
            <ul className="grid gap-5 sm:grid-cols-2">
              {highlights.map((h) => (
                <li key={h.title} className="flex gap-3">
                  <h.icon
                    className="mt-0.5 size-6 shrink-0 text-[var(--color-accent)]"
                    aria-hidden
                  />
                  <div>
                    <p className="font-medium">{h.title}</p>
                    <p className="text-sm text-[var(--color-muted)]">{h.text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      {/* Thực đơn */}
      <Section tone="surface" id="thuc-don" className="scroll-mt-20">
        <SectionHeader
          eyebrow={t.menuEyebrow}
          title={t.menuTitle}
          description={t.menuDescription}
        />
        <MenuSection menu={catalog.restaurant.menu} withNav lang={lang} />
        <p className="mt-10 rounded-[var(--radius-lg)] bg-[var(--color-surface-raised)] p-5 text-sm text-[var(--color-muted)]">
          {t.menuNote(contact.hotline)}
        </p>
      </Section>

      {/* Đặt bàn trước */}
      <Section id="dat-ban" className="scroll-mt-20">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:items-start">
          <div>
            <SectionHeader
              eyebrow={t.bookEyebrow}
              title={t.bookTitle}
              description={t.bookDescription}
              className="mb-6 md:mb-6"
            />
            <ul className="space-y-3 text-sm text-[var(--color-muted)]">
              <li>• {t.bookTip1}</li>
              <li>• {t.bookTip2}</li>
            </ul>
            <Button asChild variant="outline" className="mt-6">
              <a href={`tel:${contact.hotline.replace(/\s/g, '')}`}>
                <Phone aria-hidden />
                {t.call(contact.hotline)}
              </a>
            </Button>
          </div>
          <ReservationForm hotline={contact.hotline} lang={lang} />
        </div>
      </Section>
    </>
  );
}
