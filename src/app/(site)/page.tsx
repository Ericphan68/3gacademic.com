import { ArrowRight, Clock, MapPin, Phone } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

import { Section, SectionHeader } from '@/components/common/section';
import { HeroCarousel } from '@/components/home/hero-carousel';
import { PromoTiles } from '@/components/home/promo-tiles';
import { ClubRentalCard, MenuSection, PromoGrid, ServiceCard, ServiceGrid } from '@/components/services/catalog-blocks';
import { Button } from '@/components/ui/button';
import { BLUR_DATA_URL, MEDIA } from '@/constants/media';
import { RESTAURANT_SERVICE_ID, visibleServices } from '@/data/catalog';
import { buildMetadata } from '@/lib/seo';
import { getHomeBanners } from '@/server/services/homeBannerService';
import { getCatalog } from '@/server/services/serviceCatalogService';
import { getContactSettings } from '@/server/services/settingsService';

export const metadata = buildMetadata({
  title: 'Lotus Golf — Sân golf 9 hố, sân tập bóng, học golf và nhà hàng',
  description:
    'Sân golf 9 hố tại TP. Hồ Chí Minh: gói 50/100 bóng tập, thuê gậy, ra sân một vòng 9 hố, học golf cùng huấn luyện viên và nhà hàng. Đặt lịch online, thanh toán tại quầy.',
  path: '/',
  keywords: ['sân golf 9 hố', 'sân tập golf', 'học golf', 'thuê gậy golf', 'nhà hàng sân golf', 'Lotus Golf'],
});

export default async function HomePage() {
  const [catalog, contact, banners] = await Promise.all([getCatalog(), getContactSettings(), getHomeBanners()]);
  const play = visibleServices(catalog, 'play');
  const lessons = visibleServices(catalog, 'lesson');
  const hasPromos = catalog.promos.some((p) => p.visible);

  return (
    <>
      {/* Banner lớn trượt + 4 banner nhỏ — sửa ở Admin → Banner trang chủ */}
      <section className="pt-4 pb-10 md:pt-6 md:pb-14">
        <div className="container-lotus space-y-3 md:space-y-4">
          <h1 className="sr-only">Lotus Golf — sân golf 9 hố, sân tập bóng, học golf và nhà hàng</h1>
          <HeroCarousel slides={banners.slides.filter((s) => s.visible)} />
          <PromoTiles tiles={banners.tiles.filter((t) => t.visible)} />
        </div>
      </section>

      {/* 1. Chơi golf */}
      <Section>
        <SectionHeader
          eyebrow="Chơi golf"
          title="Tập bóng hay ra sân 9 hố?"
          description="Giá rõ ràng theo mỗi người. Chọn gói, đặt lịch, đến sân và chơi."
          action={
            <Button asChild variant="outline">
              <Link href="/choi-golf">
                Xem chi tiết
                <ArrowRight aria-hidden />
              </Link>
            </Button>
          }
        />
        <ServiceGrid services={play} />
        <div className="mt-5">
          <ClubRentalCard clubRental={catalog.clubRental} />
        </div>
      </Section>

      {/* 2. Học golf */}
      {lessons.length ? (
        <Section tone="surface">
          <SectionHeader
            eyebrow="Học golf"
            title="Chưa biết chơi? Bắt đầu cùng huấn luyện viên"
            action={
              <Button asChild variant="outline">
                <Link href="/hoc-golf">
                  Tất cả gói học
                  <ArrowRight aria-hidden />
                </Link>
              </Button>
            }
          />
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {lessons.slice(0, 3).map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
        </Section>
      ) : null}

      {/* 3. Nhà hàng */}
      <Section>
        <div className="grid gap-10 lg:grid-cols-[1fr_1.2fr] lg:items-start">
          <div>
            <SectionHeader eyebrow="Nhà hàng" title="Ăn ngon sau vòng golf" description={catalog.restaurant.intro} className="mb-8 md:mb-8" />
            <div className="relative aspect-[4/3] overflow-hidden rounded-[var(--radius-xl)]">
              <Image
                src={MEDIA.facility.lounge}
                alt="Nhà hàng Lotus Golf"
                fill
                sizes="(min-width: 1024px) 40vw, 100vw"
                placeholder="blur"
                blurDataURL={BLUR_DATA_URL}
                className="object-cover"
              />
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button asChild variant="accent">
                <Link href={`/dat-lich?dich-vu=${RESTAURANT_SERVICE_ID}`}>Đặt bàn</Link>
              </Button>
              <Button asChild variant="outline">
                <Link href="/nha-hang">Xem thực đơn</Link>
              </Button>
            </div>
          </div>
          <MenuSection menu={catalog.restaurant.menu} limit={6} />
        </div>
      </Section>

      {/* 4. Khuyến mãi */}
      {hasPromos ? (
        <Section tone="ivory">
          <SectionHeader eyebrow="Khuyến mãi" title="Ưu đãi đang áp dụng" />
          <PromoGrid promos={catalog.promos} />
        </Section>
      ) : null}

      {/* 5. Liên hệ */}
      <Section tone="navy">
        <div className="grid gap-8 md:grid-cols-[1fr_auto] md:items-center">
          <div>
            <h2 className="text-3xl text-[var(--color-champagne-50)] md:text-4xl">Hẹn gặp bạn ở sân</h2>
            <ul className="mt-6 space-y-3 text-[var(--color-navy-100)]">
              <li className="flex gap-3">
                <MapPin className="mt-0.5 size-5 shrink-0 text-[var(--color-champagne-300)]" aria-hidden />
                {contact.address}
              </li>
              <li className="flex gap-3">
                <Clock className="mt-0.5 size-5 shrink-0 text-[var(--color-champagne-300)]" aria-hidden />
                Mở cửa hằng ngày {contact.openHours}
              </li>
              <li className="flex gap-3">
                <Phone className="mt-0.5 size-5 shrink-0 text-[var(--color-champagne-300)]" aria-hidden />
                <a href={`tel:${contact.hotline.replace(/\s/g, '')}`} className="hover:text-white">
                  {contact.hotline}
                </a>
              </li>
            </ul>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button asChild variant="gold" size="lg">
              <Link href="/dat-lich">
                Đặt lịch ngay
                <ArrowRight aria-hidden />
              </Link>
            </Button>
            <Button asChild variant="inverse-outline" size="lg">
              <Link href="/contact">Chỉ đường</Link>
            </Button>
          </div>
        </div>
      </Section>
    </>
  );
}
