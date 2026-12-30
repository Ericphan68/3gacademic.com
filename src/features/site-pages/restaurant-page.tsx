import { ArrowRight, ArrowUpRight, Cake, Clock, Phone, Users, Utensils } from 'lucide-react';
import type { Metadata } from 'next';
import Image from 'next/image';

import { PageHero } from '@/components/common/page-hero';
import { Section, SectionHeader } from '@/components/common/section';
import { MenuSection, RESTAURANT_MENU_FALLBACK_IMAGE } from '@/components/services/catalog-blocks';
import { Button } from '@/components/ui/button';
import { BLUR_DATA_URL, MEDIA } from '@/constants/media';
import { isUploadedImage } from '@/data/home-banners';
import { CONTACT } from '@/constants/site';
import type { MenuItem } from '@/data/catalog';
import { COMBO_CATEGORY, PARTY_CATEGORY } from '@/data/restaurant-menu';
import { QuickReserve } from '@/features/restaurant/quick-reserve';
import { ReservationForm, type ReserveItem } from '@/features/restaurant/reservation-form';
import type { SiteLang } from '@/lib/i18n/site';
import { localizeCatalog, menuPriceTextFor, priceTextFor } from '@/lib/i18n/translate-catalog';
import { buildMetadata } from '@/lib/seo';
import { cn } from '@/lib/utils';
import { getCatalog } from '@/server/services/serviceCatalogService';
import { getContactSettings } from '@/server/services/settingsService';

/** Poster Đại tiệc cuối năm đón xuân 2027 (mặt trước: combo 01–02, mặt sau: combo 03–04 và ưu đãi nhóm). */
const COMBO_POSTERS = [
  '/images/promos/dai-tiec-cuoi-nam-2027-1.jpg',
  '/images/promos/dai-tiec-cuoi-nam-2027-2.jpg',
];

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
    bannerAlt:
      'Lotus Restaurant — Hương vị Việt bên hồ sen. Chòi lá giữa đầm sen, số 9 Liên Phường, Bình Trưng, TP.HCM. Đặt bàn 0918 898 481',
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
    imageAlt: 'Sân hiên Lotus Restaurant bên đầm sen lúc chiều tối, dây đèn vừa lên',
    galleryEyebrow: 'Không gian',
    galleryTitle: 'Ăn ngon giữa hồ sen và sân vườn',
    galleryDescription:
      'Chòi lá trên mặt hồ, bàn dài bên đồng sen, lối gạch dưới tán tre — đẹp nhất lúc hoàng hôn khi dây đèn bắt đầu sáng.',
    gallery: [
      'Bàn tiệc dài bên hồ sen',
      'Lối gạch lên đèn lúc chiều tối',
      'Sân vườn và chòi lá buổi tối',
    ],
    aboutEyebrow: 'Giới thiệu',
    aboutTitle: 'Lánh xa phố thị, giữa cánh đồng sen',
    comboEyebrow: 'Combo',
    comboTitle: 'Đại tiệc cuối năm đón xuân 2027',
    comboDescription: 'Sum vầy gia đình, bạn bè, sinh nhật, thôi nôi, tất niên.',
    comboPosters: ['Poster mặt trước', 'Poster mặt sau'],
    comboReserve: 'Đặt bàn combo',
    perksTitle: 'Ưu đãi đặt tiệc theo nhóm',
    perksDescription: 'Áp dụng cho tiệc gia đình, sinh nhật, thôi nôi và tất niên.',
    perks: [
      ['Dưới 10 khách', 'Tặng món hoặc thức uống'],
      ['Trên 10 khách', 'Tặng món và giảm hóa đơn'],
      ['Trên 20 khách', 'Tặng trang trí backdrop'],
      ['Trên 30 khách', 'Tặng trang trí và giảm hóa đơn'],
      ['Trên 50 khách', 'Tặng trang trí và âm thanh'],
    ] as [string, string][],
    perksNote: 'Mốc đúng 10 khách và việc cộng dồn ưu đãi được xác nhận khi đặt tiệc.',
    perksCall: 'Gọi đặt tiệc',
    partyEyebrow: 'Thực đơn tiệc',
    partyTitle: '7 thực đơn tiệc trọn bàn',
    partyDescription: 'Mỗi bàn 10 khách, 6 món từ khai vị đến tráng miệng.',
    perGuest: (price: string) => `${price}/khách`,
    partyPoster: 'Xem ảnh thực đơn',
    partyReserve: 'Đặt tiệc',
    customTitle: 'Tiệc tự chọn theo yêu cầu, thiết kế thực đơn riêng',
    custom: [
      [
        'Tự ghép món từ danh mục bếp tươi',
        'Khách tự chọn khai vị, món chính, lẩu, tráng miệng; bếp trưởng cân đối khẩu vị và báo giá trọn gói bàn 10 khách.',
      ],
      [
        'Tiệc đặc sản & hải sản đặt trước',
        'Nhận chế biến riêng tôm hùm, cua biển, cá mú đỏ, heo tộc nguyên con cho tiệc VIP Club House và sau giải golf.',
      ],
      [
        'Thực đơn chay thanh tịnh',
        'Sẵn sàng thực đơn chay 6 món riêng biệt, phục vụ chu đáo khách ăn chay trong đoàn.',
      ],
    ] as [string, string][],
    comboHint: 'Bấm đặt là mở khung đặt bàn ngay, combo đã ghi sẵn.',
    menuEyebrow: 'Thực đơn',
    menuTitle: 'Thực đơn Lotus Restaurant',
    menuDescription:
      'Đơn giá tính bằng VNĐ. Hải sản tươi sống và đặc sản theo thời giá được nhân viên báo giá rõ ràng trước khi chế biến.',
    menuNote: (hotline: string) =>
      `Nhận tổ chức tiệc sinh nhật, cưới hỏi, kỷ niệm ngày cưới, sự kiện và hội nghị, thiết kế thực đơn riêng theo yêu cầu — check-in sang trọng giữa sân golf và hồ sen. Món ghi “đặt trước” vui lòng báo trước khi đến — ghi vào ô “Yêu cầu thêm” khi đặt bàn bên dưới, hoặc gọi ${hotline}.`,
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
    bannerAlt:
      'Lotus Restaurant — Vietnamese flavours by the lotus pond. Thatched huts over the water, 9 Lien Phuong, Binh Trung, Ho Chi Minh City. Reservations 0918 898 481',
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
    imageAlt: 'The Lotus Restaurant terrace by the lotus pond at dusk, string lights glowing',
    galleryEyebrow: 'The space',
    galleryTitle: 'Dine between the lotus pond and the garden',
    galleryDescription:
      'Thatched huts over the water, long tables beside the lotus field, brick paths under the bamboo — loveliest at sunset when the string lights come on.',
    gallery: [
      'Long tables beside the lotus pond',
      'The brick path as the lights come on',
      'The garden and thatched huts at night',
    ],
    aboutEyebrow: 'About us',
    aboutTitle: 'Away from the city, amid the lotus fields',
    comboEyebrow: 'Combo',
    comboTitle: 'Year-end feast, welcoming spring 2027',
    comboDescription: 'For family and friends, birthdays, first birthdays and year-end parties.',
    comboPosters: ['Poster (front)', 'Poster (back)'],
    comboReserve: 'Reserve this combo',
    perksTitle: 'Group party perks',
    perksDescription: 'For family meals, birthdays, first birthdays and year-end parties.',
    perks: [
      ['Under 10 guests', 'A free dish or drink'],
      ['Over 10 guests', 'A free dish and a bill discount'],
      ['Over 20 guests', 'Free backdrop decoration'],
      ['Over 30 guests', 'Free decoration and a bill discount'],
      ['Over 50 guests', 'Free decoration and sound system'],
    ] as [string, string][],
    perksNote: 'For groups of exactly 10 and for combining perks, we will confirm when you book.',
    perksCall: 'Call to book a party',
    partyEyebrow: 'Party menus',
    partyTitle: '7 full-table party menus',
    partyDescription: 'Each table seats 10, with six courses from starters to dessert.',
    perGuest: (price: string) => `${price} per guest`,
    partyPoster: 'View menu poster (Vietnamese)',
    partyReserve: 'Book this menu',
    customTitle: 'Made-to-order parties with your own menu',
    custom: [
      [
        'Build your own menu',
        'Choose your starters, mains, hotpot and dessert; our head chef balances the flavours and quotes a package price for a table of 10.',
      ],
      [
        'Specialties & seafood, pre-ordered',
        'We prepare lobster, crab, red grouper and whole heritage pig to order for VIP Club House and post-tournament parties.',
      ],
      [
        'Vegetarian menu',
        'A separate six-course vegetarian menu is available for vegetarian guests in your group.',
      ],
    ] as [string, string][],
    comboHint:
      'Tap reserve and the booking form opens right here, with the combo already filled in.',
    menuEyebrow: 'Menu',
    menuTitle: 'Lotus Restaurant menu',
    menuDescription:
      'Prices are in VND. Live seafood and market-price specialities are quoted clearly by our staff before cooking.',
    menuNote: (hotline: string) =>
      `We host birthdays, weddings, anniversaries, events and conferences, and can design a set menu on request — an elegant setting between the golf course and the lotus pond. For dishes marked “Pre-order”, please let us know before you arrive — add it to the “Special requests” box when you reserve below, or call ${hotline}.`,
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
    bannerAlt:
      'Lotus Restaurant — 연꽃 연못가의 베트남 맛. 연못 위 초가 정자, 호치민시 빈쯩 리엔프엉 9번지. 예약 0918 898 481',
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
    imageAlt: '해 질 녘 전구가 켜진 연꽃 연못가 Lotus Restaurant 테라스',
    galleryEyebrow: '공간',
    galleryTitle: '연꽃 호수와 정원 사이에서 즐기는 식사',
    galleryDescription:
      '호수 위 초가 정자, 연꽃밭 옆의 긴 테이블, 대나무 그늘 아래 벽돌길 — 해 질 녘 전구가 하나둘 켜질 때 가장 아름답습니다.',
    gallery: [
      '연꽃 호수 옆 연회 테이블',
      '불이 켜진 저녁의 벽돌길',
      '저녁 무렵의 정원과 초가 정자',
    ],
    aboutEyebrow: '소개',
    aboutTitle: '도심을 벗어나 연꽃 들판 한가운데로',
    comboEyebrow: '콤보',
    comboTitle: '2027년 새봄맞이 송년 만찬',
    comboDescription: '가족·친구 모임, 생일, 돌잔치, 송년회에 어울리는 콤보입니다.',
    comboPosters: ['포스터 앞면', '포스터 뒷면'],
    comboReserve: '콤보 예약하기',
    perksTitle: '단체 연회 혜택',
    perksDescription: '가족 모임, 생일, 돌잔치, 송년회에 적용됩니다.',
    perks: [
      ['10명 미만', '요리 또는 음료 증정'],
      ['10명 초과', '요리 증정 및 할인'],
      ['20명 초과', '백드롭 장식 제공'],
      ['30명 초과', '장식 제공 및 할인'],
      ['50명 초과', '장식 및 음향 제공'],
    ] as [string, string][],
    perksNote: '정확히 10명인 경우와 혜택 중복 적용 여부는 예약 시 확인해 드립니다.',
    perksCall: '연회 예약 전화',
    partyEyebrow: '연회 메뉴',
    partyTitle: '테이블 단위 연회 메뉴 7종',
    partyDescription: '한 테이블 10인 기준, 전채부터 디저트까지 6코스입니다.',
    perGuest: (price: string) => `1인 ${price}`,
    partyPoster: '메뉴 이미지 보기(베트남어)',
    partyReserve: '연회 예약',
    customTitle: '맞춤 연회 · 나만의 메뉴 구성',
    custom: [
      [
        '원하는 요리로 직접 구성',
        '전채, 메인, 전골, 디저트를 직접 고르시면 주방장이 맛의 균형을 맞추고 10인 테이블 패키지 가격을 안내해 드립니다.',
      ],
      [
        '특선 요리 & 해산물 사전 주문',
        'VIP 클럽하우스 연회와 골프 대회 후 연회를 위해 랍스터, 바닷게, 홍바리, 토종돼지 통구이를 주문 조리해 드립니다.',
      ],
      ['채식 메뉴', '일행 중 채식하시는 분을 위한 별도의 6코스 채식 메뉴가 준비되어 있습니다.'],
    ] as [string, string][],
    comboHint: '예약 버튼을 누르면 콤보가 선택된 예약 창이 바로 열립니다.',
    menuEyebrow: '메뉴',
    menuTitle: 'Lotus Restaurant 메뉴',
    menuDescription:
      '가격은 베트남 동(VND) 기준입니다. 활해산물과 시가 특선 요리는 조리 전에 직원이 가격을 정확히 안내해 드립니다.',
    menuNote: (hotline: string) =>
      `생일, 결혼식, 결혼기념일, 각종 이벤트와 컨퍼런스를 진행하며 요청에 따라 맞춤 메뉴도 구성해 드립니다. 골프장과 연꽃 호수 사이의 품격 있는 공간입니다. “사전 예약”으로 표시된 메뉴는 방문 전에 미리 알려 주세요 — 아래 테이블 예약 시 “추가 요청사항”란에 적어 주시거나 ${hotline}로 전화해 주세요.`,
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
    image: MEDIA.restaurant.pond,
    keywords: t.keywords,
  });
}

/** Mô tả combo: "món A · món B" → danh sách món; câu thường → đoạn văn. */
function ComboDishes({ text, className }: { text?: string; className?: string }) {
  const dishes = (text ?? '').split(' · ').filter(Boolean);
  if (!dishes.length) return null;
  if (dishes.length === 1) {
    return <p className={cn('leading-relaxed text-[var(--color-muted)]', className)}>{text}</p>;
  }
  return (
    <ul className={cn('space-y-1.5 text-[var(--color-muted)]', className)}>
      {dishes.map((dish) => (
        <li key={dish} className="relative pl-4">
          <span
            className="absolute top-[0.6em] left-0 size-1.5 rounded-full bg-[var(--color-accent)]"
            aria-hidden
          />
          {dish}
        </li>
      ))}
    </ul>
  );
}

export async function RestaurantPage({ lang }: { lang: SiteLang }) {
  const t = T[lang];
  const [rawCatalog, contact] = await Promise.all([getCatalog(), getContactSettings()]);
  const catalog = localizeCatalog(rawCatalog, lang);
  // Combo + thực đơn tiệc (theo nhóm bản tiếng Việt) → mục riêng, không lặp trong thực đơn lẻ.
  const idsOf = (category: string) =>
    new Set(
      rawCatalog.restaurant.menu
        .filter((m) => m.visible && m.category.trim().toLowerCase() === category.toLowerCase())
        .map((m) => m.id),
    );
  const comboIds = idsOf(COMBO_CATEGORY);
  const partyIds = idsOf(PARTY_CATEGORY);
  const combos = catalog.restaurant.menu.filter((m) => comboIds.has(m.id));
  const parties = catalog.restaurant.menu.filter((m) => partyIds.has(m.id));
  const menu = catalog.restaurant.menu.filter((m) => !comboIds.has(m.id) && !partyIds.has(m.id));
  // Món khách bấm đặt: tên theo ngôn ngữ trang, tên tiếng Việt gửi nhân viên.
  const viName = new Map(rawCatalog.restaurant.menu.map((m) => [m.id, m.name]));
  const reserveItem = (m: MenuItem): ReserveItem => ({
    name: m.name,
    staffName: viName.get(m.id) ?? m.name,
    priceText: `${menuPriceTextFor(lang, m)}${m.unit ? ` / ${m.unit}` : ''}`,
  });
  const reserveProps = { hotline: contact.hotline, lang };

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
        image={MEDIA.restaurant.pond}
        banner={{ src: MEDIA.restaurant.banner, width: 2000, height: 817, alt: t.bannerAlt }}
        breadcrumbs={[{ label: t.breadcrumb }]}
        actions={
          <>
            <QuickReserve {...reserveProps}>
              <Button variant="gold" size="lg">
                {t.reserve}
                <ArrowRight aria-hidden />
              </Button>
            </QuickReserve>
            <Button asChild variant="outline" size="lg">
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
              src={MEDIA.restaurant.terraceEvening}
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

      {/* Không gian — ảnh thật nhà hàng (điện thoại: vuốt ngang) */}
      <Section tone="surface" id="khong-gian" className="scroll-mt-20">
        <SectionHeader
          eyebrow={t.galleryEyebrow}
          title={t.galleryTitle}
          description={t.galleryDescription}
        />
        <ul className="-mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-2 md:mx-0 md:grid md:grid-cols-3 md:gap-5 md:overflow-visible md:px-0 md:pb-0">
          {[
            MEDIA.restaurant.lakeTerrace,
            MEDIA.restaurant.eveningPath,
            MEDIA.restaurant.eveningGarden,
          ].map((src, i) => (
            <li
              key={src}
              className="relative aspect-[3/4] w-[78%] shrink-0 snap-center overflow-hidden rounded-[var(--radius-xl)] sm:w-[45%] md:w-auto"
            >
              <Image
                src={src}
                alt={t.gallery[i] ?? ''}
                fill
                sizes="(min-width: 768px) 33vw, 80vw"
                className="object-cover transition-transform duration-700 hover:scale-[1.03]"
              />
              <div
                className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-5 pt-16"
                aria-hidden
              >
                <p className="text-sm font-medium text-white">{t.gallery[i]}</p>
              </div>
            </li>
          ))}
        </ul>
      </Section>

      {/* Combo — poster lớn */}
      {combos.length || parties.length ? (
        <Section tone="ivory" id="combo" className="scroll-mt-20">
          <SectionHeader
            eyebrow={t.comboEyebrow}
            title={t.comboTitle}
            description={t.comboDescription}
          />
          <div className="space-y-6">
            {/* 4 combo ngang hàng, giống poster */}
            {combos.length ? (
              <>
                <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                  {combos.map((combo) => (
                    <li
                      key={combo.id}
                      className="flex flex-col overflow-hidden rounded-[var(--radius-xl)] border border-[var(--color-border)] bg-[var(--color-surface-raised)]"
                    >
                      {combo.image ? (
                        <div className="relative aspect-[3/2]">
                          <Image
                            src={combo.image}
                            alt={combo.name}
                            fill
                            sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                            className="object-cover"
                            unoptimized={isUploadedImage(combo.image)}
                          />
                        </div>
                      ) : null}
                      <div className="flex flex-1 flex-col p-5 md:p-6">
                        <h3 className="text-xl">{combo.name}</h3>
                        <p className="mt-1 text-2xl font-semibold text-[var(--color-accent)] tabular-nums">
                          {menuPriceTextFor(lang, combo)}
                        </p>
                        <ComboDishes text={combo.description} className="mt-4 flex-1 text-sm" />
                        <QuickReserve {...reserveProps} item={reserveItem(combo)}>
                          <Button variant="accent" className="mt-6 self-start">
                            {t.comboReserve}
                            <ArrowRight aria-hidden />
                          </Button>
                        </QuickReserve>
                      </div>
                    </li>
                  ))}
                </ul>
                <div className="flex flex-wrap items-center gap-3">
                  <Button asChild variant="outline">
                    <a href={`tel:${CONTACT.restaurantHotline.replace(/\s/g, '')}`}>
                      <Phone aria-hidden />
                      {t.call(CONTACT.restaurantHotline)}
                    </a>
                  </Button>
                  {COMBO_POSTERS.map((poster, i) => (
                    <Button key={poster} asChild variant="ghost">
                      <a href={poster} target="_blank" rel="noopener">
                        {t.comboPosters[i]}
                        <ArrowUpRight aria-hidden />
                      </a>
                    </Button>
                  ))}
                  <p className="w-full text-xs text-[var(--color-muted)]">{t.comboHint}</p>
                </div>
              </>
            ) : null}

            {parties.length ? (
              <div id="thuc-don-tiec" className="scroll-mt-24 pt-8 md:pt-12">
                <SectionHeader
                  eyebrow={t.partyEyebrow}
                  title={t.partyTitle}
                  description={t.partyDescription}
                  action={
                    <Button asChild variant="outline">
                      <a href={MEDIA.restaurant.partyMenu} target="_blank" rel="noopener">
                        {t.partyPoster}
                        <ArrowUpRight aria-hidden />
                      </a>
                    </Button>
                  }
                />
                <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                  {parties.map((party, i) => {
                    // Thực đơn cuối lẻ hàng ở cả lưới 2 và 3 cột (ví dụ 7 thực đơn) → trải hết chiều ngang.
                    const wide = i === parties.length - 1 && parties.length % 6 === 1;
                    const guests = Number(party.unit?.match(/\d+/)?.[0] ?? 0);
                    return (
                      <li
                        key={party.id}
                        className={cn(
                          'flex flex-col rounded-[var(--radius-xl)] border border-[var(--color-champagne-300)] bg-[var(--color-surface-raised)] p-6',
                          wide && 'md:col-span-full',
                        )}
                      >
                        <h3 className="text-xl">{party.name}</h3>
                        <p className="mt-2 text-2xl font-semibold text-[var(--color-accent)] tabular-nums">
                          {menuPriceTextFor(lang, party)}
                          {party.unit ? (
                            <span className="ml-2 text-sm font-normal text-[var(--color-muted)]">
                              / {party.unit}
                            </span>
                          ) : null}
                        </p>
                        {guests > 0 && party.price > 0 ? (
                          <p className="mt-1 text-sm font-medium">
                            {t.perGuest(priceTextFor(lang, party.price / guests))}
                          </p>
                        ) : null}
                        <ol
                          className={cn(
                            'mt-4 flex-1 list-decimal space-y-1.5 pl-5 text-sm leading-relaxed text-[var(--color-muted)] marker:text-[var(--color-accent)]',
                            wide && 'md:columns-2 md:gap-10',
                          )}
                        >
                          {party.description
                            .split(' · ')
                            .filter(Boolean)
                            .map((dish) => (
                              <li key={dish} className="break-inside-avoid pl-1">
                                {dish}
                              </li>
                            ))}
                        </ol>
                        <QuickReserve
                          {...reserveProps}
                          item={reserveItem(party)}
                          defaultGuests={guests || undefined}
                        >
                          <Button
                            variant="accent"
                            className="mt-6 self-start"
                            aria-label={`${t.partyReserve}: ${party.name}`}
                          >
                            {t.partyReserve}
                            <ArrowRight aria-hidden />
                          </Button>
                        </QuickReserve>
                      </li>
                    );
                  })}
                </ul>

                {/* Tiệc theo yêu cầu */}
                <div className="mt-5 rounded-[var(--radius-xl)] border border-[var(--color-champagne-300)] bg-[var(--color-surface-raised)] p-6 md:p-8">
                  <h3 className="text-xl md:text-2xl">{t.customTitle}</h3>
                  <dl className="mt-5 grid gap-6 md:grid-cols-3">
                    {t.custom.map(([title, text]) => (
                      <div key={title}>
                        <dt className="font-medium">{title}</dt>
                        <dd className="mt-1.5 text-sm leading-relaxed text-[var(--color-muted)]">
                          {text}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>
            ) : null}

            {/* Ưu đãi đặt tiệc theo nhóm */}
            <div className="grid gap-8 rounded-[var(--radius-xl)] bg-[var(--color-golf-900)] p-6 text-white md:p-10 lg:grid-cols-[1fr_1.4fr] lg:items-center">
              <div>
                <h3 className="text-2xl md:text-3xl">{t.perksTitle}</h3>
                <p className="mt-3 text-white/80">{t.perksDescription}</p>
                <Button asChild variant="gold" size="lg" className="mt-6">
                  <a href={`tel:${CONTACT.restaurantHotline.replace(/\s/g, '')}`}>
                    <Phone aria-hidden />
                    {t.perksCall} {CONTACT.restaurantHotline}
                  </a>
                </Button>
              </div>
              <div>
                <dl className="divide-y divide-white/15">
                  {t.perks.map(([guests, perk]) => (
                    <div key={guests} className="grid grid-cols-[8.5rem_1fr] gap-4 py-3">
                      <dt className="font-medium text-[var(--color-champagne-300)]">{guests}</dt>
                      <dd>{perk}</dd>
                    </div>
                  ))}
                </dl>
                <p className="mt-3 text-xs text-white/70">{t.perksNote}</p>
              </div>
            </div>
          </div>
        </Section>
      ) : null}

      {/* Thực đơn */}
      <Section tone="surface" id="thuc-don" className="scroll-mt-20">
        <SectionHeader
          eyebrow={t.menuEyebrow}
          title={t.menuTitle}
          description={t.menuDescription}
        />
        <MenuSection
          menu={menu}
          withNav
          lang={lang}
          fallbackImage={RESTAURANT_MENU_FALLBACK_IMAGE}
        />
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
