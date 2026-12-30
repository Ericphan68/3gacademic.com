import { ArrowRight, Clock, Coffee, MapPin, Users } from 'lucide-react';
import type { Metadata } from 'next';
import Link from 'next/link';

import { PageHero } from '@/components/common/page-hero';
import { Section, SectionHeader } from '@/components/common/section';
import { MenuSection } from '@/components/services/catalog-blocks';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { MEDIA } from '@/constants/media';
import { CAFE_MENU_NOTES } from '@/data/cafe-menu';
import { localePath, type SiteLang } from '@/lib/i18n/site';
import { localizeCatalog, tr } from '@/lib/i18n/translate-catalog';
import { buildMetadata } from '@/lib/seo';
import { getCatalog } from '@/server/services/serviceCatalogService';
import { getContactSettings } from '@/server/services/settingsService';

const HERO_IMAGE = MEDIA.lotus.hutBridge;

const T = {
  vi: {
    metaTitle: 'Cà Phê Lotus — Club House & Golf Bar',
    metaDescription:
      'Cà Phê Lotus tại Lotus Golf: cà phê Ý Lavazza, cà phê Việt, nước ép, sinh tố, bia, điểm tâm sáng cho golfer từ 06:00 và món nhắm Golf Bar đến 22:00.',
    keywords: ['Cà Phê Lotus', 'cà phê Lavazza', 'golf bar', 'điểm tâm sáng', 'Lotus Golf'],
    eyebrow: 'Club House & Golf Bar',
    title: 'Cà Phê Lotus',
    bannerAlt:
      'Sảnh Cà Phê Lotus: sofa da, bàn ghế mây, quầy bar xanh và vách kính nhìn ra sân golf, bảng hiệu Lotus Golf',
    seeMenu: 'Xem thực đơn',
    menuEyebrow: 'Thực đơn',
    menuTitle: 'Cà phê, thức uống & món nhắm',
    menuDescription: 'Gọi món tại quầy hoặc tại bàn. Thực đơn có thể thay đổi theo mùa.',
    hoursTitle: 'Giờ mở cửa',
    hoursText: 'Điểm tâm 06:00 – 10:30 · Golf Bar 10:30 – 22:00',
    locationTitle: 'Ngay tại sân',
    directions: 'Chỉ đường',
    groupTitle: 'Đi nhóm đông?',
    groupText: 'Giữ chỗ trước cho nhóm bạn, gia đình hoặc buổi gặp đối tác.',
    reserve: 'Đặt chỗ trước',
  },
  en: {
    metaTitle: 'Lotus Café — Club House & Golf Bar',
    metaDescription:
      "Lotus Café at Lotus Golf: Lavazza Italian coffee, Vietnamese coffee, fresh juices, smoothies, beer, a golfer's breakfast from 06:00 and Golf Bar bites until 22:00.",
    keywords: [
      'Lotus Café',
      'Lavazza coffee',
      'golf bar',
      'breakfast',
      'café Ho Chi Minh City',
      'Lotus Golf',
    ],
    eyebrow: 'Club House & Golf Bar',
    title: 'Lotus Café',
    bannerAlt:
      'Lotus Café lounge: leather sofas, rattan seating, a green bar counter and glass walls looking out over the golf course, with the Lotus Golf sign',
    seeMenu: 'See the menu',
    menuEyebrow: 'Menu',
    menuTitle: 'Coffee, drinks & bites',
    menuDescription: 'Order at the counter or at your table. The menu may change with the seasons.',
    hoursTitle: 'Opening hours',
    hoursText: 'Breakfast 06:00 – 10:30 · Golf Bar 10:30 – 22:00',
    locationTitle: 'Right at the course',
    directions: 'Get directions',
    groupTitle: 'Coming as a group?',
    groupText: 'Reserve ahead for friends, family or a business meeting.',
    reserve: 'Reserve a table',
  },
  ko: {
    metaTitle: '로터스 카페 — 클럽하우스 & 골프 바',
    metaDescription:
      'Lotus Golf의 로터스 카페: 라바짜 이탈리안 커피, 베트남 커피, 생과일 주스, 스무디, 맥주, 06:00부터 즐기는 골퍼 조식과 22:00까지 운영하는 골프 바 안주를 만나보세요.',
    keywords: ['로터스 카페', '라바짜 커피', '골프 바', '호치민 카페', '골퍼 조식', 'Lotus Golf'],
    eyebrow: '클럽하우스 & 골프 바',
    title: '로터스 카페',
    bannerAlt:
      '로터스 카페 라운지: 가죽 소파, 라탄 좌석, 녹색 바 카운터와 골프장이 보이는 유리창, Lotus Golf 간판',
    seeMenu: '메뉴 보기',
    menuEyebrow: '메뉴',
    menuTitle: '커피, 음료 & 안주',
    menuDescription:
      '카운터나 테이블에서 주문하실 수 있습니다. 메뉴는 계절에 따라 변경될 수 있습니다.',
    hoursTitle: '영업시간',
    hoursText: '조식 06:00 – 10:30 · 골프 바 10:30 – 22:00',
    locationTitle: '골프장 바로 안에',
    directions: '오시는 길',
    groupTitle: '단체로 방문하시나요?',
    groupText: '친구, 가족 모임이나 비즈니스 미팅을 위해 미리 자리를 예약하세요.',
    reserve: '자리 예약하기',
  },
} satisfies Record<SiteLang, unknown>;

export function cafeMetadata(lang: SiteLang): Metadata {
  const t = T[lang];
  return buildMetadata({
    lang,
    title: t.metaTitle,
    description: t.metaDescription,
    path: '/ca-phe',
    image: HERO_IMAGE,
    keywords: t.keywords,
  });
}

export async function CafePage({ lang }: { lang: SiteLang }) {
  const t = T[lang];
  const href = (path: string) => localePath(lang, path);
  const [rawCatalog, contact] = await Promise.all([getCatalog(), getContactSettings()]);
  const catalog = localizeCatalog(rawCatalog, lang);

  return (
    <>
      <PageHero
        lang={lang}
        eyebrow={t.eyebrow}
        title={t.title}
        description={catalog.cafe.intro}
        image={HERO_IMAGE}
        banner={{ src: MEDIA.lotus.cafeBanner, width: 2000, height: 667, alt: t.bannerAlt }}
        breadcrumbs={[{ label: t.title }]}
        actions={
          <Button asChild variant="gold" size="lg">
            <a href="#thuc-don">
              {t.seeMenu}
              <ArrowRight aria-hidden />
            </a>
          </Button>
        }
      />

      <Section id="thuc-don" className="scroll-mt-20">
        <SectionHeader
          eyebrow={t.menuEyebrow}
          title={t.menuTitle}
          description={t.menuDescription}
        />
        <MenuSection menu={catalog.cafe.menu} withNav lang={lang} />
        <ul className="mt-10 space-y-1.5 rounded-[var(--radius-lg)] bg-[var(--color-surface-raised)] p-5 text-sm text-[var(--color-muted)]">
          {CAFE_MENU_NOTES.map((note) => (
            <li key={note}>• {tr(lang, note)}</li>
          ))}
        </ul>
      </Section>

      <Section tone="surface">
        <div className="grid gap-5 md:grid-cols-3">
          <Card className="p-6">
            <Clock className="size-7 text-[var(--color-accent)]" aria-hidden />
            <h3 className="mt-4 text-lg font-medium">{t.hoursTitle}</h3>
            <p className="mt-1 text-sm text-[var(--color-muted)]">{t.hoursText}</p>
          </Card>
          <Card className="p-6">
            <MapPin className="size-7 text-[var(--color-accent)]" aria-hidden />
            <h3 className="mt-4 text-lg font-medium">{t.locationTitle}</h3>
            <p className="mt-1 text-sm text-[var(--color-muted)]">{contact.address}</p>
            <Button asChild variant="link" className="mt-2 h-auto px-0">
              <a href={contact.mapUrl} target="_blank" rel="noopener noreferrer">
                {t.directions}
              </a>
            </Button>
          </Card>
          <Card className="p-6">
            <Users className="size-7 text-[var(--color-accent)]" aria-hidden />
            <h3 className="mt-4 text-lg font-medium">{t.groupTitle}</h3>
            <p className="mt-1 text-sm text-[var(--color-muted)]">{t.groupText}</p>
            <Button asChild variant="outline" size="sm" className="mt-4">
              <Link href={href('/nha-hang#dat-ban')}>
                <Coffee aria-hidden />
                {t.reserve}
              </Link>
            </Button>
          </Card>
        </div>
      </Section>
    </>
  );
}
