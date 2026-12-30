import { ArrowRight, Clock, MessageCircle, Phone, Tag } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { BLUR_DATA_URL } from '@/constants/media';
import { isUploadedImage } from '@/data/home-banners';
import { type Catalog, type MenuItem, type Promo, type ServiceItem } from '@/data/catalog';
import { isActiveUntil } from '@/lib/active-until';
import { localePath, type SiteLang } from '@/lib/i18n/site';
import { menuPriceTextFor, priceTextFor } from '@/lib/i18n/translate-catalog';
import { cn } from '@/lib/utils';

const UI = {
  vi: {
    popular: 'Phổ biến',
    enroll: 'Đăng ký',
    book: 'Đặt ngay',
    consult: 'Tư vấn',
    callToJoin: 'Gọi đăng ký',
    consultLabel: (name: string) => `Tư vấn gói ${name} qua Zalo`,
    clubRental: 'Thuê gậy',
    noPromos:
      'Hiện chưa có chương trình khuyến mãi. Theo dõi Zalo của Lotus Golf để nhận ưu đãi mới nhất.',
    menuNav: 'Nhóm món',
    details: 'Xem chi tiết',
    callToBook: 'Gọi đặt chỗ',
    viewPoster: (name: string) => `Xem ảnh lớn: ${name}`,
  },
  en: {
    popular: 'Popular',
    enroll: 'Sign up',
    book: 'Book now',
    consult: 'Ask us',
    callToJoin: 'Call to sign up',
    consultLabel: (name: string) => `Ask about ${name} on Zalo`,
    clubRental: 'Club rental',
    noPromos: 'No promotions right now. Follow Lotus Golf on Zalo for the latest offers.',
    menuNav: 'Menu sections',
    details: 'See details',
    callToBook: 'Call to book',
    viewPoster: (name: string) => `View full image: ${name}`,
  },
  ko: {
    popular: '인기',
    enroll: '신청하기',
    book: '예약하기',
    consult: '상담',
    callToJoin: '전화 신청',
    consultLabel: (name: string) => `Zalo로 ${name} 상담하기`,
    clubRental: '클럽 대여',
    noPromos: '현재 진행 중인 프로모션이 없습니다. 최신 혜택은 Lotus Golf Zalo에서 확인하세요.',
    menuNav: '메뉴 카테고리',
    details: '자세히 보기',
    callToBook: '전화 예약',
    viewPoster: (name: string) => `큰 이미지 보기: ${name}`,
  },
};

/** Link tới form đặt lịch, chọn sẵn dịch vụ. */
export const bookingHref = (serviceId?: string, lang: SiteLang = 'vi') =>
  localePath(lang, serviceId ? `/dat-lich?dich-vu=${serviceId}` : '/dat-lich');

/**
 * Thẻ một gói. `consultHref` (Zalo/điện thoại) thêm nút "Tư vấn" bên cạnh nút đặt.
 * Gói hội viên mua tại quầy: nút chính là gọi hotline (`callHref`) thay cho đặt lịch.
 */
export function ServiceCard({
  service,
  consultHref,
  callHref,
  lang = 'vi',
}: {
  service: ServiceItem;
  consultHref?: string;
  callHref?: string;
  lang?: SiteLang;
}) {
  const isMember = service.group === 'member';
  const t = UI[lang];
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
        {service.featured ? <Badge variant="accent">{t.popular}</Badge> : null}
      </div>
      <p className="mt-4">
        <span className="text-3xl font-semibold text-[var(--color-accent)] tabular-nums">
          {priceTextFor(lang, service.price)}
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
          {isMember ? (
            <a href={callHref ?? 'tel:0917999148'}>
              <Phone aria-hidden />
              {t.callToJoin}
            </a>
          ) : (
            <Link href={bookingHref(service.id, lang)}>
              {service.group === 'lesson' ? t.enroll : t.book}
              <ArrowRight aria-hidden />
            </Link>
          )}
        </Button>
        {consultHref ? (
          <Button asChild variant="ghost" className="shrink-0">
            <a
              href={consultHref}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={t.consultLabel(service.name)}
            >
              <MessageCircle aria-hidden />
              {t.consult}
            </a>
          </Button>
        ) : null}
      </div>
    </Card>
  );
}

export function ServiceGrid({
  services,
  consultHref,
  callHref,
  lang = 'vi',
}: {
  services: ServiceItem[];
  consultHref?: string;
  callHref?: string;
  lang?: SiteLang;
}) {
  // 4 cột khi số gói chia hết cho 4, còn lại 3 cột để hàng cuối không lẻ loi.
  return (
    <div
      className={cn(
        'grid gap-5 sm:grid-cols-2',
        services.length % 4 === 0 ? 'lg:grid-cols-4' : 'lg:grid-cols-3',
      )}
    >
      {services.map((service) => (
        <ServiceCard
          key={service.id}
          service={service}
          consultHref={consultHref}
          callHref={callHref}
          lang={lang}
        />
      ))}
    </div>
  );
}

export function ClubRentalCard({
  clubRental,
  lang = 'vi',
}: {
  clubRental: Catalog['clubRental'];
  lang?: SiteLang;
}) {
  if (!clubRental.visible) return null;
  return (
    <Card
      id="thue-gay"
      className="flex scroll-mt-28 flex-col gap-4 p-6 sm:flex-row sm:items-center sm:justify-between"
    >
      <div>
        <h3 className="text-lg font-medium">{UI[lang].clubRental}</h3>
        <p className="mt-1 text-sm text-[var(--color-muted)]">{clubRental.description}</p>
      </div>
      <p className="shrink-0">
        <span className="text-2xl font-semibold text-[var(--color-accent)] tabular-nums">
          {priceTextFor(lang, clubRental.price)}
        </span>
        {clubRental.price ? (
          <span className="ml-1 text-sm text-[var(--color-muted)]">/ {clubRental.unit}</span>
        ) : null}
      </p>
    </Card>
  );
}

// Các poster này hiện nguyên khổ như trước (theo yêu cầu 30/12/2026); các poster khác dùng khung chung.
const NATURAL_POSTER_PROMOS = ['km-dai-tiec-cuoi-nam', 'km-dai-tiec-theo-nhom'];

export function PromoGrid({ promos, lang = 'vi' }: { promos: Promo[]; lang?: SiteLang }) {
  const items = promos.filter((p) => p.visible && isActiveUntil(p.until));
  if (!items.length) {
    return <Card className="p-8 text-center text-[var(--color-muted)]">{UI[lang].noPromos}</Card>;
  }
  return (
    <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
      {items.map((promo) => (
        <Card key={promo.id} className="flex flex-col overflow-hidden">
          {promo.image && NATURAL_POSTER_PROMOS.includes(promo.id) ? (
            // Poster lấp kín bề ngang thẻ, giữ đúng tỉ lệ gốc: không viền mờ, không cắt chữ.
            <a
              href={promo.image}
              target="_blank"
              rel="noopener"
              aria-label={UI[lang].viewPoster(promo.title)}
              className="block bg-[var(--color-navy-900)]"
            >
              <Image
                src={promo.image}
                alt={promo.title}
                width={1200}
                height={1200}
                sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                className="block h-auto w-full"
                unoptimized={isUploadedImage(promo.image)}
              />
            </a>
          ) : promo.image ? (
            // Mọi poster cùng một khung theo khổ poster Combo Golf & Ẩm thực (1371 × 1148, ~6:5) để các thẻ đều nhau. Poster hiện trọn;
            // poster khác khổ thì phần trống phủ bằng chính ảnh đó làm mờ. Bấm để xem ảnh gốc.
            <a
              href={promo.image}
              target="_blank"
              rel="noopener"
              aria-label={UI[lang].viewPoster(promo.title)}
              className="relative block aspect-[1371/1148] overflow-hidden bg-[var(--color-golf-950)]"
            >
              <Image
                src={promo.image}
                alt=""
                fill
                sizes="(min-width: 1024px) 20vw, 50vw"
                className="scale-110 object-cover opacity-60 blur-2xl"
                unoptimized={isUploadedImage(promo.image)}
                aria-hidden
              />
              <Image
                src={promo.image}
                alt={promo.title}
                fill
                sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                className="object-contain"
                unoptimized={isUploadedImage(promo.image)}
              />
            </a>
          ) : null}
          <div className="flex flex-1 flex-col p-6">
            {promo.image ? null : (
              <Tag className="mb-4 size-6 text-[var(--color-champagne-500)]" aria-hidden />
            )}
            <h3 className="text-lg font-medium">{promo.title}</h3>
            <p className="mt-2 flex-1 text-sm leading-relaxed text-[var(--color-muted)]">
              {promo.description}
            </p>
            {promo.period ? (
              <p className="mt-4 text-xs font-medium tracking-wide text-[var(--color-accent)] uppercase">
                {promo.period}
              </p>
            ) : null}
            {promo.link ? <PromoLink href={promo.link} lang={lang} /> : null}
          </div>
        </Card>
      ))}
    </div>
  );
}

function PromoLink({ href, lang }: { href: string; lang: SiteLang }) {
  const phone = href.startsWith('tel:') ? href.slice(4) : null;
  const label = phone
    ? `${UI[lang].callToBook} ${phone.replace(/^(\d{4})(\d{3})(\d{3})$/, '$1 $2 $3')}`
    : UI[lang].details;
  return (
    <Button asChild variant="outline" className="mt-5 self-start">
      {href.startsWith('/') ? (
        <Link href={localePath(lang, href)}>
          {label}
          <ArrowRight aria-hidden />
        </Link>
      ) : (
        <a href={href} {...(phone ? {} : { target: '_blank', rel: 'noopener noreferrer' })}>
          {phone ? <Phone aria-hidden /> : null}
          {label}
        </a>
      )}
    </Button>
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
  lang = 'vi',
  fallbackImage = MENU_FALLBACK_IMAGE,
}: {
  menu: MenuItem[];
  limit?: number;
  withNav?: boolean;
  lang?: SiteLang;
  /** Ảnh cho món chưa có ảnh riêng. */
  fallbackImage?: string;
}) {
  const items = menu.filter((m) => m.visible).slice(0, limit);
  const categories = [...new Set(items.map((m) => m.category))];
  // Tên nhóm tiếng Hàn không tạo được id chữ Latin → dùng số thứ tự.
  const anchor = (c: string) => menuCategoryId(c) || `nhom-${categories.indexOf(c) + 1}`;
  return (
    <div>
      {withNav && categories.length > 1 ? (
        <nav
          aria-label={UI[lang].menuNav}
          className="sticky top-16 z-20 -mx-4 mb-8 overflow-x-auto border-b border-[var(--color-border)] bg-[var(--color-background)]/95 px-4 py-3 backdrop-blur md:top-[4.5rem]"
        >
          <ul className="flex gap-2 md:flex-wrap">
            {categories.map((c) => (
              <li key={c} className="shrink-0">
                <a
                  href={`#${anchor(c)}`}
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
              id={anchor(category)}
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
                    <MenuThumb item={item} fallbackImage={fallbackImage} />
                    <MenuItemText item={item} lang={lang} />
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

/** Logo nền xanh (400×400) cho món chưa có ảnh: Lotus Golf (mặc định, trang Cà phê) và Lotus Restaurant. */
const MENU_FALLBACK_IMAGE = '/images/logo-lotus-golf-nen-xanh.jpg';
export const RESTAURANT_MENU_FALLBACK_IMAGE = '/images/logo-lotus-restaurant-nen-xanh.jpg';

/** Ảnh món (vuông). Chưa có ảnh → logo nền xanh, giữ thực đơn đều hàng. */
function MenuThumb({ item, fallbackImage }: { item: MenuItem; fallbackImage: string }) {
  const box = 'relative size-20 shrink-0 overflow-hidden rounded-[var(--radius-md)] sm:size-24';
  if (!item.image) {
    return (
      <div className={cn(box, 'bg-[var(--color-golf-900)]')} aria-hidden>
        <Image src={fallbackImage} alt="" fill sizes="96px" className="object-cover" />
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

function MenuItemText({ item, lang }: { item: MenuItem; lang: SiteLang }) {
  return (
    <div className="min-w-0 flex-1">
      <div className="flex items-start justify-between gap-4">
        <p className="font-medium">{item.name}</p>
        <div className="max-w-[45%] shrink-0 text-right sm:max-w-none">
          <p className="font-semibold text-[var(--color-accent)] tabular-nums sm:whitespace-nowrap">
            {menuPriceTextFor(lang, item)}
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
