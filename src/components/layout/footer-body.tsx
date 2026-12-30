'use client';

import {
  ArrowRight,
  CalendarCheck,
  Car,
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Star,
  Utensils,
} from 'lucide-react';
import Link from 'next/link';

import { Logo } from './logo';
import { SocialLinks } from './social-links';

import { FOOTER_NAV } from '@/constants/navigation';
import { CONTACT, GOOGLE_RATING, SITE } from '@/constants/site';
import { useSiteLang } from '@/hooks/useSiteLang';
import { isTranslatedPath, localePath, navText } from '@/lib/i18n/site';
import type { ContactSettings } from '@/server/services/settingsService';

const TEXT = {
  vi: {
    ctaEyebrow: 'Hẹn gặp bạn trên sân golf',
    ctaTitle: 'Sẵn sàng cho lượt bóng tiếp theo?',
    ctaText: 'Đặt lịch online trong một phút, thanh toán tại quầy. Sân lên đèn đến 22:00 mỗi tối.',
    book: 'Đặt lịch ngay',
    call: 'Gọi',
    tagline: SITE.tagline,
    description:
      'Sân golf 9 hố có đèn đêm, sân tập bóng bên hồ, Cà Phê Lotus và Lotus Restaurant ngay cạnh sân, giữa lòng TP. Hồ Chí Minh.',
    ratingLabel: 'trên Google',
    ratingCount: (n: number) => `${n} đánh giá`,
    contactTitle: 'Liên hệ',
    directions: 'Chỉ đường',
    golfLine: 'Sân golf',
    restaurantLine: 'Đặt bàn, đặt tiệc',
    zalo: 'Nhắn tin qua Zalo',
    parking: 'Bãi xe riêng trong khuôn viên',
    hoursTitle: 'Giờ mở cửa',
    everyDay: 'Mỗi ngày',
    hours: [
      { name: 'Sân golf & sân tập', time: CONTACT.openHours },
      { name: 'Cà Phê · điểm tâm', time: '06:00 – 10:30' },
      { name: 'Golf Bar', time: '10:30 – 22:00' },
      { name: 'Lotus Restaurant', time: CONTACT.openHours },
    ],
    nightTitle: 'Golf Night & BBQ',
    nightText: 'Thứ Ba & Thứ Sáu, 18:00 – 22:00',
    follow: 'Kết nối với chúng tôi',
    followText: 'Nhắn Zalo hoặc WhatsApp, đội ngũ Lotus trả lời trong giờ mở cửa.',
    rights: 'Bảo lưu mọi quyền.',
    privacy: 'Bảo mật',
    terms: 'Điều khoản',
  },
  en: {
    ctaEyebrow: 'See you on the course',
    ctaTitle: 'Ready for your next round?',
    ctaText:
      'Book online in a minute and pay at the counter. The course is floodlit until 22:00 every night.',
    book: 'Book now',
    call: 'Call',
    tagline: SITE.taglineEn,
    description:
      'A floodlit 9-hole course, a lakeside driving range, Lotus Café and Lotus Restaurant right by the course, in Ho Chi Minh City.',
    ratingLabel: 'on Google',
    ratingCount: (n: number) => `${n} reviews`,
    contactTitle: 'Contact',
    directions: 'Get directions',
    golfLine: 'Golf course',
    restaurantLine: 'Tables & parties',
    zalo: 'Message us on Zalo',
    parking: 'Private parking on site',
    hoursTitle: 'Opening hours',
    everyDay: 'Daily',
    hours: [
      { name: 'Course & driving range', time: CONTACT.openHours },
      { name: 'Café · breakfast', time: '06:00 – 10:30' },
      { name: 'Golf Bar', time: '10:30 – 22:00' },
      { name: 'Lotus Restaurant', time: CONTACT.openHours },
    ],
    nightTitle: 'Golf Night & BBQ',
    nightText: 'Tuesday & Friday, 18:00 – 22:00',
    follow: 'Stay in touch',
    followText: 'Message us on Zalo or WhatsApp. The Lotus team replies during opening hours.',
    rights: 'All rights reserved.',
    privacy: 'Privacy',
    terms: 'Terms',
  },
  ko: {
    ctaEyebrow: '골프 코스에서 만나요',
    ctaTitle: '다음 라운드를 준비하셨나요?',
    ctaText: '1분이면 온라인 예약 완료, 결제는 현장에서. 매일 밤 22:00까지 조명이 켜집니다.',
    book: '지금 예약',
    call: '전화',
    tagline: '스마트한 골프. 진심 어린 서비스. 오래가는 인연.',
    description:
      '야간 조명을 갖춘 9홀 코스, 호숫가 드라이빙 레인지, 코스 바로 옆 로터스 카페와 로터스 레스토랑 — 호찌민시 중심에 있습니다.',
    ratingLabel: 'Google 평점',
    ratingCount: (n: number) => `리뷰 ${n}개`,
    contactTitle: '연락처',
    directions: '길찾기',
    golfLine: '골프 코스',
    restaurantLine: '테이블·연회 예약',
    zalo: 'Zalo로 문의하기',
    parking: '단지 내 전용 주차장',
    hoursTitle: '영업시간',
    everyDay: '매일',
    hours: [
      { name: '코스 & 드라이빙 레인지', time: CONTACT.openHours },
      { name: '카페 · 조식', time: '06:00 – 10:30' },
      { name: '골프 바', time: '10:30 – 22:00' },
      { name: '로터스 레스토랑', time: CONTACT.openHours },
    ],
    nightTitle: 'Golf Night & BBQ',
    nightText: '화요일 & 금요일, 18:00 – 22:00',
    follow: '소통 채널',
    followText: 'Zalo 또는 WhatsApp으로 메시지를 보내 주세요. 영업시간 내에 답변드립니다.',
    rights: 'All rights reserved.',
    privacy: '개인정보 처리방침',
    terms: '이용약관',
  },
};

/**
 * Trang đã kết thúc bằng lời mời đặt lịch riêng (trang chủ, Về chúng tôi, Liên hệ, FAQ)
 * hoặc chính là trang đặt lịch: không hiện thêm dải "Sẵn sàng…" để khỏi lặp hai nút liền nhau.
 */
const PAGES_WITH_OWN_CTA = new Set(['/', '/about', '/contact', '/faq', '/dat-lich']);

const tel = (n: string) => `tel:${n.replace(/\s/g, '')}`;
const heading =
  'mb-5 text-[11px] font-semibold tracking-[0.18em] text-[var(--color-champagne-300)] uppercase';
const iconCls = 'mt-0.5 size-4 shrink-0 text-[var(--color-champagne-300)]';

export function FooterBody({ contact }: { contact: ContactSettings }) {
  const year = 2026;
  const { lang, path } = useSiteLang();
  const showCta = !PAGES_WITH_OWN_CTA.has(path);
  const t = TEXT[lang];
  const full = Math.floor(GOOGLE_RATING.score);
  const half = GOOGLE_RATING.score - full >= 0.5;

  return (
    <footer className="border-t border-white/10 bg-[var(--color-golf-950)] text-[var(--color-golf-100)]">
      {/* 1. Lời mời đặt lịch — chỉ ở trang chưa có lời mời riêng */}
      {showCta ? (
        <div className="bg-[var(--color-golf-50)]">
          <div className="container-lotus flex flex-col gap-5 py-7 md:py-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <p className="text-[11px] font-semibold tracking-[0.18em] text-[var(--color-champagne-700)] uppercase">
                {t.ctaEyebrow}
              </p>
              <p className="mt-1 text-2xl font-semibold text-[var(--color-golf-900)] md:text-3xl">
                {t.ctaTitle}
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-[var(--color-golf-700)] md:text-[15px]">
                {t.ctaText}
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href={localePath(lang, '/dat-lich')}
                className="inline-flex h-12 items-center gap-2 rounded-full bg-[var(--color-golf-800)] px-6 text-sm font-semibold text-white transition-colors hover:bg-[var(--color-golf-900)]"
              >
                <CalendarCheck className="size-4" aria-hidden />
                {t.book}
              </Link>
              <a
                href={tel(contact.hotline)}
                className="inline-flex h-12 items-center gap-2 rounded-full border border-[var(--color-golf-300)] bg-white px-6 text-sm font-semibold text-[var(--color-golf-900)] transition-colors hover:border-[var(--color-golf-600)]"
              >
                <Phone className="size-4" aria-hidden />
                {t.call} {contact.hotline}
              </a>
            </div>
          </div>
        </div>
      ) : null}

      {/* 2. Thương hiệu · liên hệ · giờ mở cửa */}
      <div className="container-lotus py-14 md:py-16">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <Logo inverse size="lg" href={localePath(lang, '/')} />
            <p className="mt-5 max-w-md text-[15px] font-medium text-white">{t.tagline}</p>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-[var(--color-golf-200)]">
              {t.description}
            </p>

            <a
              href={contact.mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-4 rounded-[var(--radius-lg)] border border-white/10 bg-white/[0.04] px-4 py-3 transition-colors hover:border-white/25"
            >
              <span className="text-3xl leading-none font-semibold text-white">
                {GOOGLE_RATING.score.toLocaleString(lang === 'vi' ? 'vi-VN' : 'en-US')}
              </span>
              <span className="flex flex-col gap-1">
                <span className="flex gap-0.5" aria-hidden>
                  {Array.from({ length: 5 }, (_, i) => (
                    <span key={i} className="relative size-4">
                      <Star className="absolute inset-0 size-4 text-white/30" />
                      {i < full || (i === full && half) ? (
                        <span
                          className="absolute inset-y-0 left-0 overflow-hidden"
                          style={{ width: i < full ? '100%' : '50%' }}
                        >
                          <Star className="size-4 fill-[var(--color-champagne-300)] text-[var(--color-champagne-300)]" />
                        </span>
                      ) : null}
                    </span>
                  ))}
                </span>
                <span className="text-xs text-[var(--color-golf-200)]">
                  {t.ratingCount(GOOGLE_RATING.count)} {t.ratingLabel}
                </span>
              </span>
            </a>
          </div>

          <div className="lg:col-span-4">
            <p className={heading}>{t.contactTitle}</p>
            <ul className="space-y-3.5 text-sm">
              <li className="flex gap-3">
                <MapPin className={iconCls} aria-hidden />
                <span>
                  {contact.address}
                  <a
                    href={contact.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 flex items-center gap-1 font-medium text-[var(--color-champagne-300)] transition-colors hover:text-white"
                  >
                    {t.directions}
                    <ArrowRight className="size-3.5" aria-hidden />
                  </a>
                </span>
              </li>
              <li className="flex gap-3">
                <Phone className={iconCls} aria-hidden />
                <span>
                  <span className="block text-xs text-[var(--color-golf-300)]">{t.golfLine}</span>
                  <a
                    href={tel(contact.hotline)}
                    className="font-medium transition-colors hover:text-white"
                  >
                    {contact.hotline}
                  </a>
                </span>
              </li>
              <li className="flex gap-3">
                <Utensils className={iconCls} aria-hidden />
                <span>
                  <span className="block text-xs text-[var(--color-golf-300)]">
                    {t.restaurantLine}
                  </span>
                  <a
                    href={tel(CONTACT.restaurantHotline)}
                    className="font-medium transition-colors hover:text-white"
                  >
                    {CONTACT.restaurantHotline}
                  </a>
                </span>
              </li>
              <li className="flex gap-3">
                <Mail className={iconCls} aria-hidden />
                <a
                  href={`mailto:${contact.email}`}
                  className="break-all transition-colors hover:text-white"
                >
                  {contact.email}
                </a>
              </li>
              <li className="flex gap-3">
                <MessageCircle className={iconCls} aria-hidden />
                <a
                  href={contact.zalo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-white"
                >
                  {t.zalo}
                </a>
              </li>
              <li className="flex gap-3">
                <Car className={iconCls} aria-hidden />
                <span>{t.parking}</span>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <p className={heading}>{t.hoursTitle}</p>
            <div className="rounded-[var(--radius-lg)] border border-white/10 bg-white/[0.04] p-5">
              <p className="flex items-center gap-2 text-xs font-medium text-[var(--color-golf-300)]">
                <Clock className="size-3.5" aria-hidden />
                {t.everyDay}
              </p>
              <dl className="mt-3 divide-y divide-white/10 text-sm">
                {t.hours.map((h) => (
                  <div key={h.name} className="flex items-baseline justify-between gap-3 py-2.5">
                    <dt className="text-[var(--color-golf-200)]">{h.name}</dt>
                    <dd className="shrink-0 font-medium text-white tabular-nums">{h.time}</dd>
                  </div>
                ))}
              </dl>
              <Link
                href={localePath(lang, '/khuyen-mai')}
                className="mt-3 block rounded-[var(--radius-md)] bg-[var(--color-champagne-300)]/10 px-3 py-2.5 transition-colors hover:bg-[var(--color-champagne-300)]/20"
              >
                <span className="block text-sm font-semibold text-[var(--color-champagne-200)]">
                  {t.nightTitle}
                </span>
                <span className="text-xs text-[var(--color-golf-200)]">{t.nightText}</span>
              </Link>
            </div>
          </div>
        </div>

        {/* 3. Điều hướng · kết nối */}
        <div className="mt-14 grid grid-cols-2 gap-x-6 gap-y-10 border-t border-white/10 pt-12 lg:grid-cols-4">
          {FOOTER_NAV.map((group) => (
            <nav
              key={group.title}
              aria-label={{ vi: group.title, en: group.titleEn, ko: group.titleKo }[lang]}
            >
              <p className={heading}>
                {{ vi: group.title, en: group.titleEn, ko: group.titleKo }[lang]}
              </p>
              <ul className="space-y-2.5">
                {group.items
                  .filter((item) => lang === 'vi' || isTranslatedPath(item.href))
                  .map((item) => (
                    <li key={item.href}>
                      <Link
                        href={localePath(lang, item.href)}
                        className="text-sm text-[var(--color-golf-100)] transition-colors hover:text-white hover:underline hover:underline-offset-4"
                      >
                        {navText(lang, item)}
                      </Link>
                    </li>
                  ))}
              </ul>
            </nav>
          ))}
          <div className="col-span-2 lg:col-span-1">
            <p className={heading}>{t.follow}</p>
            <p className="mb-4 max-w-xs text-sm leading-relaxed text-[var(--color-golf-200)]">
              {t.followText}
            </p>
            <SocialLinks
              facebook={contact.facebook}
              zalo={contact.zalo}
              whatsapp={contact.whatsapp}
            />
          </div>
        </div>
      </div>

      {/* 4. Bản quyền */}
      <div className="border-t border-white/10">
        <div className="container-lotus flex flex-col gap-3 py-6 text-xs text-[var(--color-golf-300)] sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {SITE.legalName}. {t.rights}
          </p>
          {/* mr: chừa chỗ cho cụm nút nhắn tin nổi ở góc phải */}
          <div className="mr-14 flex flex-wrap gap-x-5 gap-y-2">
            <Link href="/privacy" className="transition-colors hover:text-white">
              {t.privacy}
            </Link>
            <Link href="/terms" className="transition-colors hover:text-white">
              {t.terms}
            </Link>
            <Link href="/faq" className="transition-colors hover:text-white">
              FAQ
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
