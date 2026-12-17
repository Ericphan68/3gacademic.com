import { ArrowRight, Clock, Flag, MapPin, Users } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

import { PageHero } from '@/components/common/page-hero';
import { Section, SectionHeader } from '@/components/common/section';
import { ClubRentalCard, ServiceGrid } from '@/components/services/catalog-blocks';
import { Button } from '@/components/ui/button';
import { BLUR_DATA_URL, MEDIA } from '@/constants/media';
import { visibleServices } from '@/data/catalog';
import { buildMetadata } from '@/lib/seo';
import { getCatalog } from '@/server/services/serviceCatalogService';
import { getContactSettings } from '@/server/services/settingsService';

export const metadata = buildMetadata({
  title: 'Chơi golf — Gói bóng tập, thuê gậy, ra sân 9 hố',
  description:
    'Bảng giá gói 50 bóng, 100 bóng, thuê gậy và ra sân một vòng 9 hố tại Lotus Golf. Đặt lịch online không cần tài khoản, thanh toán tại quầy.',
  path: '/choi-golf',
  image: MEDIA.hero.home,
  keywords: ['sân golf 9 hố', 'gói bóng tập golf', 'thuê gậy golf', 'Lotus Golf'],
});

const HIGHLIGHTS = [
  { icon: Flag, title: '9 hố', text: 'Một vòng trọn vẹn trong khoảng 2 – 2,5 giờ.' },
  { icon: Users, title: 'Tee dài & Tee ngắn', text: 'Tee ngắn nhẹ nhàng cho người mới, tee dài cho golfer đã quen sân.' },
  { icon: MapPin, title: 'Sân tập bóng', text: 'Khu đánh bóng để khởi động trước khi ra sân hoặc tập riêng.' },
];

export default async function PlayGolfPage() {
  const [catalog, contact] = await Promise.all([getCatalog(), getContactSettings()]);
  const play = visibleServices(catalog, 'play');

  return (
    <>
      <PageHero
        eyebrow="Chơi golf"
        title="Tập bóng và ra sân 9 hố"
        description="Chọn gói, xem giá và đặt lịch trong một phút. Không cần tài khoản — nhân viên gọi xác nhận, bạn trả tiền tại quầy."
        image={MEDIA.hero.home}
        breadcrumbs={[{ label: 'Chơi golf' }]}
        actions={
          <Button asChild variant="gold" size="lg">
            <Link href="/dat-lich">
              Đặt lịch ngay
              <ArrowRight aria-hidden />
            </Link>
          </Button>
        }
      />

      <Section>
        <SectionHeader eyebrow="Bảng giá" title="Các gói chơi golf" description="Giá tính theo mỗi người." />
        <ServiceGrid services={play} />
        <div className="mt-5">
          <ClubRentalCard clubRental={catalog.clubRental} />
        </div>
      </Section>

      <Section tone="surface" id="gioi-thieu-san" className="scroll-mt-20">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div>
            <SectionHeader
              eyebrow="Giới thiệu sân"
              title="Sân golf 9 hố giữa thành phố"
              description="Đủ thử thách cho golfer quen sân, đủ thân thiện cho người lần đầu cầm gậy. Caddie và nhân viên luôn sẵn sàng hướng dẫn."
              className="mb-8 md:mb-8"
            />
            <ul className="space-y-5">
              {HIGHLIGHTS.map((h) => (
                <li key={h.title} className="flex gap-4">
                  <h.icon className="mt-0.5 size-6 shrink-0 text-[var(--color-accent)]" aria-hidden />
                  <div>
                    <p className="font-medium">{h.title}</p>
                    <p className="text-sm text-[var(--color-muted)]">{h.text}</p>
                  </div>
                </li>
              ))}
              <li className="flex gap-4">
                <Clock className="mt-0.5 size-6 shrink-0 text-[var(--color-accent)]" aria-hidden />
                <div>
                  <p className="font-medium">Mở cửa {contact.openHours}</p>
                  <p className="text-sm text-[var(--color-muted)]">{contact.address}</p>
                </div>
              </li>
            </ul>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-[var(--radius-xl)]">
            <Image
              src={MEDIA.facility['driving-range']}
              alt="Sân golf Lotus Golf"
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
