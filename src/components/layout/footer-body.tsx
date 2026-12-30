'use client';

import { Clock, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import Link from 'next/link';

import { Logo } from './logo';
import { SocialLinks } from './social-links';

import { FOOTER_NAV } from '@/constants/navigation';
import { SITE } from '@/constants/site';
import { useSiteLang } from '@/hooks/useSiteLang';
import { isTranslatedPath, localePath, navText } from '@/lib/i18n/site';
import type { ContactSettings } from '@/server/services/settingsService';

const TEXT = {
  vi: {
    tagline: SITE.tagline,
    description: SITE.description,
    open: 'Mở cửa hằng ngày',
    directions: 'Chỉ đường',
    zalo: 'Nhắn tin qua Zalo',
    follow: 'Kết nối với chúng tôi',
    rights: 'Bảo lưu mọi quyền.',
    privacy: 'Bảo mật',
    terms: 'Điều khoản',
  },
  en: {
    tagline: SITE.taglineEn,
    description:
      'A 9-hole golf course, driving range, golf lessons with our coaches and a restaurant right by the course. Book online, pay at the counter.',
    open: 'Open daily',
    directions: 'Get directions',
    zalo: 'Message us on Zalo',
    follow: 'Follow us',
    rights: 'All rights reserved.',
    privacy: 'Privacy',
    terms: 'Terms',
  },
  ko: {
    tagline: '스마트한 골프. 진심 어린 서비스. 오래가는 인연.',
    description:
      '9홀 골프 코스, 드라이빙 레인지, 코치와 함께하는 골프 레슨, 코스 바로 옆 레스토랑. 온라인으로 예약하고 현장에서 결제하세요.',
    open: '매일 영업',
    directions: '길찾기',
    zalo: 'Zalo로 문의하기',
    follow: '팔로우하기',
    rights: 'All rights reserved.',
    privacy: '개인정보 처리방침',
    terms: '이용약관',
  },
};

export function FooterBody({ contact }: { contact: ContactSettings }) {
  const year = 2026;
  const { lang } = useSiteLang();
  const t = TEXT[lang];

  return (
    <footer className="border-t border-white/10 bg-[var(--color-golf-950)] text-[var(--color-golf-100)]">
      <div className="container-lotus py-14 md:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.15fr_2fr]">
          {/* Cột thương hiệu */}
          <div>
            <Logo inverse size="lg" href={localePath(lang, '/')} />
            <p className="mt-5 max-w-sm text-sm leading-relaxed">{t.tagline}</p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-[var(--color-golf-200)]">
              {t.description}
            </p>

            <ul className="mt-7 space-y-3 text-sm">
              <li className="flex gap-3">
                <MapPin
                  className="mt-0.5 size-4 shrink-0 text-[var(--color-champagne-300)]"
                  aria-hidden
                />
                <span>
                  {contact.address}
                  <a
                    href={contact.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 block font-medium text-[var(--color-champagne-300)] transition-colors hover:text-white hover:underline"
                  >
                    {t.directions} →
                  </a>
                </span>
              </li>
              <li className="flex gap-3">
                <Clock
                  className="mt-0.5 size-4 shrink-0 text-[var(--color-champagne-300)]"
                  aria-hidden
                />
                <span>
                  {t.open} {contact.openHours}
                </span>
              </li>
              <li className="flex gap-3">
                <Phone
                  className="mt-0.5 size-4 shrink-0 text-[var(--color-champagne-300)]"
                  aria-hidden
                />
                <a
                  href={`tel:${contact.hotline.replace(/\s/g, '')}`}
                  className="transition-colors hover:text-white"
                >
                  {contact.hotline}
                </a>
              </li>
              <li className="flex gap-3">
                <Mail
                  className="mt-0.5 size-4 shrink-0 text-[var(--color-champagne-300)]"
                  aria-hidden
                />
                <a href={`mailto:${contact.email}`} className="transition-colors hover:text-white">
                  {contact.email}
                </a>
              </li>
              <li className="flex gap-3">
                <MessageCircle
                  className="mt-0.5 size-4 shrink-0 text-[var(--color-champagne-300)]"
                  aria-hidden
                />
                <a
                  href={contact.zalo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-white"
                >
                  {t.zalo}
                </a>
              </li>
            </ul>

            <div className="mt-7">
              <p className="mb-3 text-[11px] font-semibold tracking-widest text-[var(--color-champagne-300)] uppercase">
                {t.follow}
              </p>
              <SocialLinks
                facebook={contact.facebook}
                zalo={contact.zalo}
                whatsapp={contact.whatsapp}
              />
            </div>
          </div>

          {/* Các cột điều hướng */}
          <div className="grid gap-8 sm:grid-cols-3">
            {FOOTER_NAV.map((group) => (
              <nav
                key={group.title}
                aria-label={{ vi: group.title, en: group.titleEn, ko: group.titleKo }[lang]}
              >
                <p className="mb-4 text-[11px] font-semibold tracking-widest text-[var(--color-champagne-300)] uppercase">
                  {{ vi: group.title, en: group.titleEn, ko: group.titleKo }[lang]}
                </p>
                <ul className="space-y-2.5">
                  {group.items
                    .filter((item) => lang === 'vi' || isTranslatedPath(item.href))
                    .map((item) => (
                      <li key={item.href}>
                        <Link
                          href={localePath(lang, item.href)}
                          className="text-sm transition-colors hover:text-white hover:underline hover:underline-offset-4"
                        >
                          {navText(lang, item)}
                        </Link>
                      </li>
                    ))}
                </ul>
              </nav>
            ))}
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-lotus flex flex-col gap-3 py-6 text-xs text-[var(--color-golf-200)] sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {SITE.legalName}. {t.rights}
          </p>
          {/* mr: chừa chỗ cho cụm nút nhắn tin nổi ở góc phải */}
          <div className="mr-12 flex flex-wrap gap-x-5 gap-y-2">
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
