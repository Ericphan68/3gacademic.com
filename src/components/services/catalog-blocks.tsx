import { ArrowRight, Clock, MessageCircle, Tag } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { BLUR_DATA_URL } from '@/constants/media';
import { isUploadedImage } from '@/data/home-banners';
import {
  menuPriceText,
  priceText,
  type Catalog,
  type MenuItem,
  type Promo,
  type ServiceItem,
} from '@/data/catalog';
import { cn } from '@/lib/utils';

/** Link tới form đặt lịch, chọn sẵn dịch vụ. */
export const bookingHref = (serviceId?: string) =>
  serviceId ? `/dat-lich?dich-vu=${serviceId}` : '/dat-lich';

/**
 * Thẻ một gói. `consultHref` (Zalo/điện thoại) thêm nút "Tư vấn" bên cạnh nút đặt.
 */
export function ServiceCard({
  service,
  consultHref,
}: {
  service: ServiceItem;
  consultHref?: string;
}) {
  return (
    <Card
      id={service.id}
      className={cn(
        'flex scroll-mt-28 flex-col p-6',
        service.featured && 'border-[var(--color-accent)] ring-1 ring-[var(--color-accent)]',
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <h3 className="text-lg leading-snug font-medium">{service.name}</h3>
        {service.featured ? <Badge variant="accent">Phổ biến</Badge> : null}
      </div>
      <p className="mt-4">
        <span className="text-3xl font-semibold text-[var(--color-accent)] tabular-nums">
          {priceText(service.price)}
        </span>
        {service.price ? (
          <span className="ml-1 text-sm text-[var(--color-muted)]">/ {service.unit}</span>
        ) : null}
      </p>
      {service.duration ? (
        <p className="mt-2 flex items-center gap-1.5 text-sm text-[var(--color-muted)]">
          <Clock className="size-4" aria-hidden />
          {service.duration}
        </p>
      ) : null}
      <p className="mt-3 flex-1 text-sm leading-relaxed text-[var(--color-muted)]">
        {service.description}
      </p>
      <div className="mt-6 flex gap-2">
        <Button asChild variant={service.featured ? 'accent' : 'outline'} className="flex-1">
          <Link href={bookingHref(service.id)}>
            {service.group === 'lesson' ? 'Đăng ký' : 'Đặt ngay'}
            <ArrowRight aria-hidden />
          </Link>
        </Button>
        {consultHref ? (
          <Button asChild variant="ghost" className="shrink-0">
            <a
              href={consultHref}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Tư vấn gói ${service.name} qua Zalo`}
            >
              <MessageCircle aria-hidden />
              Tư vấn
            </a>
          </Button>
        ) : null}
      </div>
    </Card>
  );
}

export function ServiceGrid({ services }: { services: ServiceItem[] }) {
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {services.map((service) => (
        <ServiceCard key={service.id} service={service} />
      ))}
    </div>
  );
}

export function ClubRentalCard({ clubRental }: { clubRental: Catalog['clubRental'] }) {
  if (!clubRental.visible) return null;
  return (
    <Card
      id="thue-gay"
      className="flex scroll-mt-28 flex-col gap-4 p-6 sm:flex-row sm:items-center sm:justify-between"
    >
      <div>
        <h3 className="text-lg font-medium">Thuê gậy</h3>
        <p className="mt-1 text-sm text-[var(--color-muted)]">{clubRental.description}</p>
      </div>
      <p className="shrink-0">
        <span className="text-2xl font-semibold text-[var(--color-accent)] tabular-nums">
          {priceText(clubRental.price)}
        </span>
        {clubRental.price ? (
          <span className="ml-1 text-sm text-[var(--color-muted)]">/ {clubRental.unit}</span>
        ) : null}
      </p>
    </Card>
  );
}

export function PromoGrid({ promos }: { promos: Promo[] }) {
  const items = promos.filter((p) => p.visible);
  if (!items.length) {
    return (
      <Card className="p-8 text-center text-[var(--color-muted)]">
        Hiện chưa có chương trình khuyến mãi. Theo dõi Zalo của Lotus Golf để nhận ưu đãi mới nhất.
      </Card>
    );
  }
  return (
    <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
      {items.map((promo) => (
        <Card key={promo.id} className="flex flex-col p-6">
          <Tag className="size-6 text-[var(--color-champagne-500)]" aria-hidden />
          <h3 className="mt-4 text-lg font-medium">{promo.title}</h3>
          <p className="mt-2 flex-1 text-sm leading-relaxed text-[var(--color-muted)]">
            {promo.description}
          </p>
          {promo.period ? (
            <p className="mt-4 text-xs font-medium tracking-wide text-[var(--color-accent)] uppercase">
              {promo.period}
            </p>
          ) : null}
        </Card>
      ))}
    </div>
  );
}

/** Thực đơn nhóm theo danh mục. `limit` để rút gọn trên trang chủ. */
/** id neo cho từng nhóm món: "Món đặc biệt" → "mon-dac-biet". */
export function menuCategoryId(category: string): string {
  return category
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'D')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

/**
 * Thực đơn nhóm theo danh mục. Món có ảnh → thẻ có ảnh; món không ảnh → dòng
 * gọn kiểu thực đơn giấy. `withNav` = thanh chọn nhóm món dính trên đầu.
 */
export function MenuSection({
  menu,
  limit,
  withNav = false,
}: {
  menu: MenuItem[];
  limit?: number;
  withNav?: boolean;
}) {
  const items = menu.filter((m) => m.visible).slice(0, limit);
  const categories = [...new Set(items.map((m) => m.category))];
  return (
    <div>
      {withNav && categories.length > 1 ? (
        <nav
          aria-label="Nhóm món"
          className="sticky top-16 z-20 -mx-4 mb-8 overflow-x-auto border-b border-[var(--color-border)] bg-[var(--color-background)]/95 px-4 py-3 backdrop-blur md:top-[4.5rem]"
        >
          <ul className="flex gap-2 md:flex-wrap">
            {categories.map((c) => (
              <li key={c} className="shrink-0">
                <a
                  href={`#${menuCategoryId(c)}`}
                  className="block rounded-full border border-[var(--color-border-strong)] bg-[var(--color-surface-raised)] px-4 py-1.5 text-sm whitespace-nowrap transition-colors hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]"
                >
                  {c}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      ) : null}
      <div className="space-y-12">
        {categories.map((category) => {
          const list = items.filter((m) => m.category === category);
          return (
            <section
              key={category}
              id={menuCategoryId(category)}
              className="scroll-mt-20"
              aria-label={category}
            >
              <h3 className="mb-4 text-2xl">{category}</h3>
              <ul className="grid grid-cols-1 gap-x-10 md:grid-cols-2">
                {list.map((item) => (
                  <li
                    key={item.id}
                    className="flex gap-4 border-b border-dashed border-[var(--color-border)] py-4"
                  >
                    <MenuThumb item={item} />
                    <MenuItemText item={item} />
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
      </div>
    </div>
  );
}

/** Ảnh món (vuông). Chưa có ảnh → ô chờ có logo hoa sen, giữ thực đơn đều hàng. */
function MenuThumb({ item }: { item: MenuItem }) {
  const box = 'relative size-20 shrink-0 overflow-hidden rounded-[var(--radius-md)] sm:size-24';
  if (!item.image) {
    return (
      <div className={cn(box, 'grid place-items-center bg-[var(--color-accent)]/8')} aria-hidden>
        <Image
          src="/images/logo-mark-green.png"
          alt=""
          width={40}
          height={40}
          className="size-9 opacity-30 sm:size-10"
        />
      </div>
    );
  }
  return (
    <div className={box}>
      <Image
        src={item.image}
        alt={item.name}
        fill
        sizes="96px"
        unoptimized={isUploadedImage(item.image)}
        placeholder="blur"
        blurDataURL={BLUR_DATA_URL}
        className="object-cover"
      />
    </div>
  );
}

function MenuItemText({ item }: { item: MenuItem }) {
  return (
    <div className="min-w-0 flex-1">
      <div className="flex items-start justify-between gap-4">
        <p className="font-medium">{item.name}</p>
        <div className="max-w-[45%] shrink-0 text-right sm:max-w-none">
          <p className="font-semibold text-[var(--color-accent)] tabular-nums sm:whitespace-nowrap">
            {menuPriceText(item)}
          </p>
          {item.unit ? <p className="text-xs text-[var(--color-muted)]">{item.unit}</p> : null}
        </div>
      </div>
      {item.description ? (
        <p className="mt-1 line-clamp-3 text-sm text-[var(--color-muted)]">{item.description}</p>
      ) : null}
    </div>
  );
}
