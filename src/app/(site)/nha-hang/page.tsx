import { ArrowRight, Cake, Clock, Phone, Users, Utensils } from 'lucide-react';
import Image from 'next/image';

import { PageHero } from '@/components/common/page-hero';
import { Section, SectionHeader } from '@/components/common/section';
import { MenuSection } from '@/components/services/catalog-blocks';
import { Button } from '@/components/ui/button';
import { BLUR_DATA_URL, MEDIA } from '@/constants/media';
import { ReservationForm } from '@/features/restaurant/reservation-form';
import { buildMetadata } from '@/lib/seo';
import { getCatalog } from '@/server/services/serviceCatalogService';
import { getContactSettings } from '@/server/services/settingsService';

export const metadata = buildMetadata({
  title: 'Lotus Restaurant — Thực đơn và đặt bàn trước',
  description:
    'Lotus Restaurant — Vườn Ẩm Thực Cánh Đồng Sen tại Lotus Golf: món đồng quê, hải sản tươi sống, lẩu, mẹt heo tộc, gà thả vườn. Đặt bàn trước, đặt tiệc gia đình và công ty.',
  path: '/nha-hang',
  image: MEDIA.hero.lounge,
  keywords: ['Lotus Restaurant', 'Vườn Ẩm Thực Cánh Đồng Sen', 'nhà hàng Thủ Đức', 'đặt bàn', 'đặt tiệc', 'hải sản tươi sống'],
});

export default async function RestaurantPage() {
  const [catalog, contact] = await Promise.all([getCatalog(), getContactSettings()]);

  const highlights = [
    { icon: Clock, title: 'Giờ phục vụ', text: `Mở cửa hằng ngày ${contact.openHours}` },
    { icon: Utensils, title: 'Nguyên liệu tươi mỗi sáng', text: 'Hải sản tươi sống, gà thả vườn, đặc sản đồng quê.' },
    { icon: Users, title: 'Nhóm & gia đình', text: 'Bàn cho nhóm bạn, gia đình, khách đi cùng golfer.' },
    { icon: Cake, title: 'Tiệc & sự kiện', text: 'Sinh nhật, liên hoan công ty, tiệc sau giải golf.' },
  ];

  return (
    <>
      <PageHero
        eyebrow="Lotus Restaurant"
        title="Vườn Ẩm Thực Cánh Đồng Sen"
        description="Hương sen thanh khiết · Vị quê đẳng cấp. Món đồng quê, hải sản tươi sống, lẩu và tiệc — ngay cạnh sân golf."

        image={MEDIA.hero.lounge}
        breadcrumbs={[{ label: 'Nhà hàng' }]}
        actions={
          <>
            <Button asChild variant="gold" size="lg">
              <a href="#dat-ban">
                Đặt bàn trước
                <ArrowRight aria-hidden />
              </a>
            </Button>
            <Button asChild variant="inverse-outline" size="lg">
              <a href="#thuc-don">Xem thực đơn</a>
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
              alt="Không gian nhà hàng Lotus Golf"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              placeholder="blur"
              blurDataURL={BLUR_DATA_URL}
              className="object-cover"
            />
          </div>
          <div>
            <SectionHeader eyebrow="Giới thiệu" title="Lánh xa phố thị, giữa cánh đồng sen" description={catalog.restaurant.intro} className="mb-8 md:mb-8" />
            <ul className="grid gap-5 sm:grid-cols-2">
              {highlights.map((h) => (
                <li key={h.title} className="flex gap-3">
                  <h.icon className="mt-0.5 size-6 shrink-0 text-[var(--color-accent)]" aria-hidden />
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
          eyebrow="Thực đơn"
          title="Thực đơn Lotus Restaurant"
          description="Đơn giá tính bằng VNĐ. Hải sản tươi sống và đặc sản theo thời giá được nhân viên báo giá rõ ràng trước khi chế biến."
        />
        <MenuSection menu={catalog.restaurant.menu} withNav />
        <p className="mt-10 rounded-[var(--radius-lg)] bg-[var(--color-surface-raised)] p-5 text-sm text-[var(--color-muted)]">
          Nhận đặt tiệc gia đình, hội nghị và thiết kế thực đơn riêng theo yêu cầu. Món ghi “đặt trước” vui lòng báo trước khi đến —
          ghi vào ô “Yêu cầu thêm” khi đặt bàn bên dưới, hoặc gọi {contact.hotline}.
        </p>
      </Section>

      {/* Đặt bàn trước */}
      <Section id="dat-ban" className="scroll-mt-20">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:items-start">
          <div>
            <SectionHeader
              eyebrow="Đặt bàn trước"
              title="Giữ chỗ trước, đến là có bàn"
              description="Gửi yêu cầu giữ chỗ — nhân viên nhận thông báo ngay và gọi lại xác nhận. Bạn gọi món khi đến nhà hàng."
              className="mb-6 md:mb-6"
            />
            <ul className="space-y-3 text-sm text-[var(--color-muted)]">
              <li>• Nhóm trên 30 khách hoặc tiệc trọn gói: vui lòng gọi hotline.</li>
              <li>• Cần bánh, trang trí, âm thanh: ghi vào ô “Yêu cầu thêm”.</li>
            </ul>
            <Button asChild variant="outline" className="mt-6">
              <a href={`tel:${contact.hotline.replace(/\s/g, '')}`}>
                <Phone aria-hidden />
                Gọi {contact.hotline}
              </a>
            </Button>
          </div>
          <ReservationForm hotline={contact.hotline} />
        </div>
      </Section>
    </>
  );
}
