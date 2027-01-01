import {
  ArrowRight,
  Car,
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
} from 'lucide-react';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';

import { PageHero } from '@/components/common/page-hero';
import { Section, SectionHeader } from '@/components/common/section';
import { Button } from '@/components/ui/button';
import { BLUR_DATA_URL, MEDIA } from '@/constants/media';
import { CONTACT } from '@/constants/site';
import { ContactForm } from '@/features/contact/contact-form';
import { localePath, type SiteLang } from '@/lib/i18n/site';
import { buildMetadata } from '@/lib/seo';
import { getContactSettings } from '@/server/services/settingsService';

const T = {
  vi: {
    metaTitle: 'Liên hệ & đường đến sân golf Lotus',
    bannerAlt: 'Liên hệ Lotus Golf — Hẹn gặp bạn trên sân golf. Hotline / Zalo: 0917 999 148',
    metaDescription:
      'Địa chỉ, hotline/Zalo 0917 999 148, email và giờ mở cửa 06:00–22:00 của Lotus Golf tại Bình Trưng, TP.HCM. Chỉ đường Google Maps, gửi câu hỏi trực tiếp.',
    keywords: ['liên hệ Lotus Golf Center', 'địa chỉ sân tập golf', 'hotline golf'],
    eyebrow: 'Liên hệ',
    title: 'Lotus luôn sẵn sàng hỗ trợ bạn',
    description:
      'Gọi hotline, nhắn Zalo hoặc gửi biểu mẫu. Đội chăm sóc khách hàng phản hồi trong giờ làm việc, thường dưới 30 phút.',
    breadcrumb: 'Liên hệ',
    hotlineHint: 'Trực từ 06:00 đến 22:00 mỗi ngày',
    zaloValue: 'Nhắn tin qua Zalo',
    zaloHint: 'Phản hồi nhanh nhất trong giờ làm việc',
    emailHint: 'Dành cho yêu cầu doanh nghiệp và hợp tác',
    locationEyebrow: 'Địa điểm',
    locationTitle: 'Tìm đường đến Lotus',
    locationDescription: 'Trung tâm nằm trong nội thành, thuận tiện di chuyển sau giờ làm.',
    address: 'Địa chỉ',
    openHours: 'Giờ mở cửa',
    openHoursPrefix: 'Tất cả các ngày trong tuần, ',
    parking: 'Đỗ xe',
    parkingNote: CONTACT.parkingNote as string,
    mapLink: 'Chỉ đường đến Lotus Golf',
    mapTitle: 'Bản đồ Google: Lotus Golf, số 9 Liên Phường, Bình Trưng',
    entranceAlt: 'Lối đi lát gạch trong khuôn viên Lotus Golf',
    loungeAlt: 'Ghế ngồi trong chòi lá bên đầm sen',
    ctaTitle: 'Muốn đến thử ngay?',
    ctaText:
      'Bạn không cần gọi trước. Đặt lịch trực tuyến mất chưa tới hai phút và bạn nhận mã QR check-in ngay sau đó.',
    ctaButton: 'Đặt lịch trải nghiệm',
    ctaHref: '/booking',
  },
  en: {
    metaTitle: 'Contact & Directions',
    bannerAlt: 'Contact Lotus Golf — see you on the golf course. Hotline / Zalo: 0917 999 148',
    metaDescription:
      'Address, hotline/Zalo 0917 999 148, email and opening hours (06:00–22:00) of Lotus Golf in Ho Chi Minh City. Google Maps directions and a contact form.',
    keywords: [
      'contact Lotus Golf Center',
      'golf driving range address',
      'golf hotline Ho Chi Minh City',
    ],
    eyebrow: 'Contact',
    title: "We're here to help",
    description:
      'Call our hotline, message us on Zalo or send the form. Our customer care team replies during opening hours, usually within 30 minutes.',
    breadcrumb: 'Contact',
    hotlineHint: 'Staffed daily from 06:00 to 22:00',
    zaloValue: 'Message us on Zalo',
    zaloHint: 'Fastest replies during opening hours',
    emailHint: 'For corporate enquiries and partnerships',
    locationEyebrow: 'Location',
    locationTitle: 'Getting to Lotus',
    locationDescription: "We're right in the city, an easy trip after work.",
    address: 'Address',
    openHours: 'Opening hours',
    openHoursPrefix: 'Every day, ',
    parking: 'Parking',
    parkingNote:
      'Private on-site parking, free for guests with a booking. Cars enter through Gate 2, motorbikes through Gate 1.',
    mapLink: 'Get directions',
    mapTitle: 'Google map: Lotus Golf, 9 Lien Phuong, Binh Trung',
    entranceAlt: 'Brick path through the Lotus Golf grounds',
    loungeAlt: 'Seating in a thatched hut by the lotus pond',
    ctaTitle: 'Want to try it out?',
    ctaText:
      "No need to call ahead. Booking online takes less than two minutes, and we'll call you shortly to confirm.",
    ctaButton: 'Book a visit',
    ctaHref: '/dat-lich',
  },
  ko: {
    metaTitle: '문의 및 오시는 길',
    bannerAlt: 'Lotus Golf 문의 — 골프 코스에서 만나요. 핫라인 / Zalo: 0917 999 148',
    metaDescription:
      'Lotus Golf Center 연락처: 주소, 핫라인, Zalo, 이메일, 영업시간 06:00–22:00, 주차 안내. 문의 양식으로 궁금한 점을 바로 보내 주세요.',
    keywords: ['Lotus Golf Center 문의', '호치민 골프 연습장 주소', '호치민 골프 핫라인'],
    eyebrow: '문의',
    title: 'Lotus가 언제든 도와드립니다',
    description:
      '핫라인으로 전화하시거나 Zalo 메시지 또는 문의 양식을 보내 주세요. 고객 지원팀이 영업시간 내에 보통 30분 이내로 답변해 드립니다.',
    breadcrumb: '문의',
    hotlineHint: '매일 06:00부터 22:00까지 운영',
    zaloValue: 'Zalo로 메시지 보내기',
    zaloHint: '영업시간 내 가장 빠른 답변',
    emailHint: '기업 문의 및 제휴 문의',
    locationEyebrow: '위치',
    locationTitle: 'Lotus 오시는 길',
    locationDescription: '시내에 위치해 퇴근 후에도 편하게 방문하실 수 있습니다.',
    address: '주소',
    openHours: '영업시간',
    openHoursPrefix: '연중무휴, ',
    parking: '주차',
    parkingNote:
      '단지 내 전용 주차장이 있으며, 예약 고객은 무료입니다. 승용차는 2번 게이트, 오토바이는 1번 게이트로 진입해 주세요.',
    mapLink: '길찾기',
    mapTitle: 'Google 지도: Lotus Golf, 빈쯩 리엔프엉 9번지',
    entranceAlt: 'Lotus Golf 구내 벽돌길',
    loungeAlt: '연못가 초가 정자 좌석',
    ctaTitle: '지금 바로 방문해 보시겠어요?',
    ctaText:
      '미리 전화하실 필요 없습니다. 온라인 예약은 2분이면 충분하며, 곧 전화로 예약을 확인해 드립니다.',
    ctaButton: '체험 예약하기',
    ctaHref: '/dat-lich',
  },
} satisfies Record<SiteLang, unknown>;

export function contactMetadata(lang: SiteLang): Metadata {
  const t = T[lang];
  return buildMetadata({
    lang,
    title: t.metaTitle,
    description: t.metaDescription,
    path: '/contact',
    image: MEDIA.hero.contact,
    keywords: t.keywords,
  });
}

export async function ContactPage({ lang }: { lang: SiteLang }) {
  const t = T[lang];
  // Thông tin liên hệ sửa ở Admin → Cấu hình.
  const contact = await getContactSettings();
  const hotline = contact.hotline.replace(/\s/g, '');
  const href = (path: string) => localePath(lang, path);

  const channels = [
    {
      icon: Phone,
      label: 'Hotline',
      value: hotline.replace(/^(\d{4})(\d{3})(\d{3})$/, '$1 $2 $3'),
      href: `tel:${hotline}`,
      hint: t.hotlineHint,
    },
    {
      icon: MessageCircle,
      label: 'Zalo',
      value: t.zaloValue,
      href: contact.zalo,
      hint: t.zaloHint,
      external: true,
    },
    {
      icon: Mail,
      label: 'Email',
      value: contact.email,
      href: `mailto:${contact.email}`,
      hint: t.emailHint,
    },
  ];

  return (
    <>
      <PageHero
        eyebrow={t.eyebrow}
        title={t.title}
        description={t.description}
        image={MEDIA.hero.contact}
        banner={{ src: MEDIA.lotus.contactBanner, width: 2000, height: 667, alt: t.bannerAlt }}
        breadcrumbs={[{ label: t.breadcrumb }]}
        size="sm"
        lang={lang}
      />

      {/* Kênh liên hệ */}
      <Section className="!pb-0">
        <div className="grid gap-5 md:grid-cols-3">
          {channels.map((channel) => (
            <a
              key={channel.label}
              href={channel.href}
              {...(channel.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              className="group rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface-raised)] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[var(--color-accent)] hover:shadow-[var(--shadow-card)]"
            >
              <span className="mb-4 flex size-11 items-center justify-center rounded-full bg-[var(--color-golf-50)] text-[var(--color-accent)]">
                <channel.icon className="size-5" aria-hidden />
              </span>
              <p className="text-xs tracking-widest text-[var(--color-muted)] uppercase">
                {channel.label}
              </p>
              <p className="mt-1 text-lg font-medium transition-colors group-hover:text-[var(--color-accent)]">
                {channel.value}
              </p>
              <p className="mt-2 text-sm text-[var(--color-muted)]">{channel.hint}</p>
            </a>
          ))}
        </div>
      </Section>

      {/* Địa chỉ, bản đồ, đỗ xe */}
      <Section>
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <SectionHeader
              eyebrow={t.locationEyebrow}
              title={t.locationTitle}
              description={t.locationDescription}
              className="!mb-8"
            />

            <ul className="space-y-5">
              <li className="flex gap-4">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-[var(--color-muted-surface)] text-[var(--color-accent)]">
                  <MapPin className="size-4" aria-hidden />
                </span>
                <div>
                  <p className="font-medium">{t.address}</p>
                  <p className="mt-1 text-sm text-[var(--color-muted)]">{contact.address}</p>
                </div>
              </li>

              <li className="flex gap-4">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-[var(--color-muted-surface)] text-[var(--color-accent)]">
                  <Clock className="size-4" aria-hidden />
                </span>
                <div>
                  <p className="font-medium">{t.openHours}</p>
                  <p className="mt-1 text-sm text-[var(--color-muted)]">
                    {t.openHoursPrefix}
                    {contact.openHours}
                  </p>
                </div>
              </li>

              <li className="flex gap-4">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-[var(--color-muted-surface)] text-[var(--color-accent)]">
                  <Car className="size-4" aria-hidden />
                </span>
                <div>
                  <p className="font-medium">{t.parking}</p>
                  <p className="mt-1 text-sm text-[var(--color-muted)]">{t.parkingNote}</p>
                </div>
              </li>
            </ul>

            {/* Bản đồ Google thật, ghim đúng sân + nút mở chỉ đường */}
            <div className="mt-8 overflow-hidden rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface-raised)]">
              <iframe
                src={CONTACT.mapEmbedUrl}
                title={t.mapTitle}
                className="block aspect-[4/3] w-full border-0 sm:aspect-video"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
              <div className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between">
                <p className="flex items-start gap-2 text-sm text-[var(--color-muted)]">
                  <MapPin
                    className="mt-0.5 size-4 shrink-0 text-[var(--color-accent)]"
                    aria-hidden
                  />
                  {contact.address}
                </p>
                <Button asChild variant="accent" className="shrink-0 rounded-full">
                  <a href={contact.mapUrl} target="_blank" rel="noopener noreferrer">
                    <Navigation aria-hidden />
                    {t.mapLink}
                  </a>
                </Button>
              </div>
            </div>

            {/* Ảnh lối vào */}
            <div className="mt-6 grid grid-cols-2 gap-4">
              {[MEDIA.hero.contact, MEDIA.facility.lounge].map((src, index) => (
                <div
                  key={src}
                  className="relative aspect-[4/3] overflow-hidden rounded-[var(--radius-lg)] bg-[var(--color-muted-surface)]"
                >
                  <Image
                    src={src}
                    alt={index === 0 ? t.entranceAlt : t.loungeAlt}
                    fill
                    sizes="(min-width: 1024px) 24vw, 45vw"
                    placeholder="blur"
                    blurDataURL={BLUR_DATA_URL}
                    className="object-cover"
                  />
                </div>
              ))}
            </div>
          </div>

          <div>
            <ContactForm lang={lang} />

            <div className="mt-6 rounded-[var(--radius-lg)] border border-[var(--color-champagne-200)] bg-[var(--color-champagne-50)] p-6">
              <h3 className="text-lg">{t.ctaTitle}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--color-champagne-800)]">
                {t.ctaText}
              </p>
              <Button asChild variant="primary" className="mt-5">
                <Link href={href(t.ctaHref)}>
                  {t.ctaButton}
                  <ArrowRight aria-hidden />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}
