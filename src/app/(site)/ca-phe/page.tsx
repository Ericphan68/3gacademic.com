import { ArrowRight, Clock, Coffee, MapPin, Users } from 'lucide-react';
import Link from 'next/link';

import { PageHero } from '@/components/common/page-hero';
import { Section, SectionHeader } from '@/components/common/section';
import { MenuSection } from '@/components/services/catalog-blocks';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { fnbImage } from '@/constants/media';
import { buildMetadata } from '@/lib/seo';
import { CAFE_MENU_NOTES } from '@/data/cafe-menu';
import { getCatalog } from '@/server/services/serviceCatalogService';
import { getContactSettings } from '@/server/services/settingsService';

const HERO_IMAGE = fnbImage(1);

export const metadata = buildMetadata({
  title: 'Cà Phê Lotus — Club House & Golf Bar',
  description:
    'Cà Phê Lotus tại Lotus Golf: cà phê Ý Lavazza, cà phê Việt, nước ép, sinh tố, bia, điểm tâm sáng cho golfer từ 06:00 và món nhắm Golf Bar đến 22:00.',
  path: '/ca-phe',
  image: HERO_IMAGE,
  keywords: ['Cà Phê Lotus', 'cà phê Lavazza', 'golf bar', 'điểm tâm sáng', 'Lotus Golf'],
});

export default async function CafePage() {
  const [catalog, contact] = await Promise.all([getCatalog(), getContactSettings()]);

  return (
    <>
      <PageHero
        eyebrow="Club House & Golf Bar"
        title="Cà Phê Lotus"
        description={catalog.cafe.intro}
        image={HERO_IMAGE}
        breadcrumbs={[{ label: 'Cà Phê Lotus' }]}
        actions={
          <Button asChild variant="gold" size="lg">
            <a href="#thuc-don">
              Xem thực đơn
              <ArrowRight aria-hidden />
            </a>
          </Button>
        }
      />

      <Section id="thuc-don" className="scroll-mt-20">
        <SectionHeader eyebrow="Thực đơn" title="Cà phê, thức uống & món nhắm" description="Gọi món tại quầy hoặc tại bàn. Thực đơn có thể thay đổi theo mùa." />
        <MenuSection menu={catalog.cafe.menu} withNav />
        <ul className="mt-10 space-y-1.5 rounded-[var(--radius-lg)] bg-[var(--color-surface-raised)] p-5 text-sm text-[var(--color-muted)]">
          {CAFE_MENU_NOTES.map((note) => (
            <li key={note}>• {note}</li>
          ))}
        </ul>
      </Section>

      <Section tone="surface">
        <div className="grid gap-5 md:grid-cols-3">
          <Card className="p-6">
            <Clock className="size-7 text-[var(--color-accent)]" aria-hidden />
            <h3 className="mt-4 text-lg font-medium">Giờ mở cửa</h3>
            <p className="mt-1 text-sm text-[var(--color-muted)]">Điểm tâm 06:00 – 10:30 · Golf Bar 10:30 – 22:00</p>
          </Card>
          <Card className="p-6">
            <MapPin className="size-7 text-[var(--color-accent)]" aria-hidden />
            <h3 className="mt-4 text-lg font-medium">Ngay tại sân</h3>
            <p className="mt-1 text-sm text-[var(--color-muted)]">{contact.address}</p>
            <Button asChild variant="link" className="mt-2 h-auto px-0">
              <Link href="/contact">Chỉ đường</Link>
            </Button>
          </Card>
          <Card className="p-6">
            <Users className="size-7 text-[var(--color-accent)]" aria-hidden />
            <h3 className="mt-4 text-lg font-medium">Đi nhóm đông?</h3>
            <p className="mt-1 text-sm text-[var(--color-muted)]">Giữ chỗ trước cho nhóm bạn, gia đình hoặc buổi gặp đối tác.</p>
            <Button asChild variant="outline" size="sm" className="mt-4">
              <Link href="/nha-hang#dat-ban">
                <Coffee aria-hidden />
                Đặt chỗ trước
              </Link>
            </Button>
          </Card>
        </div>
      </Section>
    </>
  );
}
