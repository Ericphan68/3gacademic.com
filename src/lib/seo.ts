import type { Metadata } from 'next';

import { MEDIA } from '@/constants/media';
import { CONTACT, SITE } from '@/constants/site';
import { isTranslatedPath, localePath, type SiteLang } from '@/lib/i18n/site';

/** Tạo metadata cho một trang, kế thừa cấu hình chung của site. */
export function buildMetadata({
  title,
  description,
  path,
  image,
  keywords,
  noIndex,
  lang = 'vi',
  absoluteTitle = false,
  type = 'website',
}: {
  /** true = không thêm đuôi " | Lotus Golf Center" (tiêu đề đã có tên thương hiệu). */
  absoluteTitle?: boolean;
  /** 'article' cho bài tin tức. */
  type?: 'website' | 'article';
  /** Ngôn ngữ của trang; trang có bản dịch tự thêm liên kết hreflang. */
  lang?: SiteLang;
  title: string;
  description: string;
  path: string;
  image?: string;
  keywords?: string[];
  noIndex?: boolean;
}): Metadata {
  const abs = (p: string) => `${SITE.url}${p === '/' ? '' : p}`;
  const url = abs(localePath(lang, path));
  const languages = isTranslatedPath(path)
    ? {
        vi: abs(path),
        en: abs(localePath('en', path)),
        ko: abs(localePath('ko', path)),
        'x-default': abs(path),
      }
    : undefined;
  const ogImage = image ?? MEDIA.ogDefault;

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    keywords,
    alternates: { canonical: url, ...(languages ? { languages } : {}) },
    openGraph: {
      type,
      locale: { vi: SITE.locale, en: 'en_US', ko: 'ko_KR' }[lang],
      url,
      siteName: SITE.name,
      title,
      description,
      images: [{ url: ogImage, width: 1200, height: 630, alt: title }],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [ogImage],
    },
    ...(noIndex ? { robots: { index: false, follow: false } } : {}),
  };
}

/** Số điện thoại dạng quốc tế cho Google: "0917 999 148" → "+84917999148". */
export function intlPhone(phone: string): string {
  const digits = phone.replace(/[^\d+]/g, '');
  if (digits.startsWith('+')) return digits;
  if (digits.startsWith('84')) return `+${digits}`;
  return digits.startsWith('0') ? `+84${digits.slice(1)}` : digits;
}

/** Thông tin liên hệ đang dùng (Admin → Cấu hình), đủ để khai báo cho Google. */
export interface BusinessContact {
  hotline: string;
  email: string;
  address: string;
  mapUrl: string;
  facebook?: string;
  instagram?: string;
  youtube?: string;
  tiktok?: string;
}

/**
 * Structured data cho Google: Lotus Golf là một sân golf (GolfCourse), trong đó có
 * nhà hàng và quán cà phê. Giúp Google hiểu đúng loại hình, địa chỉ, giờ mở cửa, số điện thoại.
 * Dùng ở khung trang public (SiteShell).
 */
export function localBusinessJsonLd(contact: BusinessContact) {
  const id = `${SITE.url}/#organization`;
  const address = {
    '@type': 'PostalAddress',
    streetAddress: contact.address || CONTACT.addressLine,
    addressLocality: 'Thành phố Hồ Chí Minh',
    addressRegion: 'Hồ Chí Minh',
    addressCountry: CONTACT.country,
  };
  const hours = [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
      opens: CONTACT.openTime,
      closes: CONTACT.closeTime,
    },
  ];
  const geo = { '@type': 'GeoCoordinates', latitude: CONTACT.geo.lat, longitude: CONTACT.geo.lng };
  const sameAs = [contact.facebook, contact.instagram, contact.youtube, contact.tiktok].filter(
    (v): v is string => typeof v === 'string' && /^https:\/\//.test(v),
  );

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'GolfCourse',
        '@id': id,
        name: SITE.shortName,
        alternateName: [SITE.name, 'Lotus Golf - 9 hole course & drive range'],
        description: SITE.description,
        url: SITE.url,
        logo: `${SITE.url}/icon.png`,
        image: [`${SITE.url}${MEDIA.ogDefault}`],
        telephone: intlPhone(contact.hotline || CONTACT.hotline),
        email: contact.email || CONTACT.email,
        priceRange: '100.000đ – 2.000.000đ',
        currenciesAccepted: 'VND',
        paymentAccepted: 'Cash, Credit Card, Bank Transfer',
        address,
        geo,
        hasMap: contact.mapUrl || CONTACT.mapUrl,
        openingHoursSpecification: hours,
        ...(sameAs.length ? { sameAs } : {}),
        amenityFeature: [
          { '@type': 'LocationFeatureSpecification', name: '9-hole golf course', value: true },
          { '@type': 'LocationFeatureSpecification', name: 'Driving range', value: true },
          {
            '@type': 'LocationFeatureSpecification',
            name: 'Night lighting until 22:00',
            value: true,
          },
          { '@type': 'LocationFeatureSpecification', name: 'Golf lessons', value: true },
          { '@type': 'LocationFeatureSpecification', name: 'Club rental', value: true },
          { '@type': 'LocationFeatureSpecification', name: 'Free parking', value: true },
        ],
        department: [{ '@id': `${SITE.url}/#restaurant` }, { '@id': `${SITE.url}/#cafe` }],
      },
      {
        '@type': 'Restaurant',
        '@id': `${SITE.url}/#restaurant`,
        name: 'Lotus Restaurant',
        url: `${SITE.url}/nha-hang`,
        menu: `${SITE.url}/nha-hang`,
        image: [`${SITE.url}${MEDIA.restaurant.pond}`],
        servesCuisine: ['Vietnamese', 'Seafood'],
        acceptsReservations: true,
        telephone: intlPhone(CONTACT.restaurantHotline),
        priceRange: '$$',
        address,
        geo,
        openingHoursSpecification: hours,
        containedInPlace: { '@id': id },
      },
      {
        '@type': 'CafeOrCoffeeShop',
        '@id': `${SITE.url}/#cafe`,
        name: 'Cà Phê Lotus',
        url: `${SITE.url}/ca-phe`,
        menu: `${SITE.url}/ca-phe`,
        servesCuisine: ['Coffee', 'Breakfast'],
        priceRange: '$',
        address,
        geo,
        openingHoursSpecification: hours,
        containedInPlace: { '@id': id },
      },
      {
        '@type': 'WebSite',
        '@id': `${SITE.url}/#website`,
        url: SITE.url,
        name: SITE.shortName,
        alternateName: SITE.name,
        inLanguage: ['vi', 'en', 'ko'],
        publisher: { '@id': id },
      },
    ],
  };
}

/** Structured data cho một bài tin tức. */
export function articleJsonLd(post: {
  title: string;
  summary: string | null;
  slug: string;
  coverImage: string | null;
  author: string | null;
  publishedAt: string | null;
  updatedAt: string;
}) {
  const url = `${SITE.url}/thu-vien/${post.slug}`;
  const image = post.coverImage ?? MEDIA.ogDefault;
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title.slice(0, 110),
    description: post.summary ?? undefined,
    image: [image.startsWith('http') ? image : `${SITE.url}${image}`],
    datePublished: post.publishedAt ?? post.updatedAt,
    dateModified: post.updatedAt,
    author: post.author
      ? { '@type': 'Person', name: post.author }
      : { '@type': 'Organization', name: SITE.shortName, url: SITE.url },
    publisher: { '@id': `${SITE.url}/#organization` },
    mainEntityOfPage: url,
    inLanguage: 'vi',
  };
}

/** Structured data cho một sự kiện. */
export function eventJsonLd(event: {
  title: string;
  description: string;
  startsAt: string;
  endsAt: string;
  location: string;
  fee: number;
  slug: string;
  banner: string;
  capacity: number;
  registered: number;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Event',
    name: event.title,
    description: event.description,
    startDate: event.startsAt,
    endDate: event.endsAt,
    eventStatus: 'https://schema.org/EventScheduled',
    eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
    image: `${SITE.url}${event.banner}`,
    url: `${SITE.url}/events/${event.slug}`,
    location: {
      '@type': 'Place',
      name: `${SITE.name} — ${event.location}`,
      address: {
        '@type': 'PostalAddress',
        streetAddress: CONTACT.addressLine,
        addressLocality: CONTACT.district,
        addressCountry: CONTACT.country,
      },
    },
    organizer: { '@type': 'Organization', name: SITE.name, url: SITE.url },
    offers: {
      '@type': 'Offer',
      price: event.fee,
      priceCurrency: 'VND',
      availability:
        event.registered < event.capacity
          ? 'https://schema.org/InStock'
          : 'https://schema.org/SoldOut',
      url: `${SITE.url}/events/${event.slug}`,
    },
  };
}
