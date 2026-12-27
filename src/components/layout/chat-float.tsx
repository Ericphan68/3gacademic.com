'use client';

import type { MouseEvent, ReactNode } from 'react';

import { useSiteLang } from '@/hooks/useSiteLang';
import { cn } from '@/lib/utils';
import type { ContactSettings } from '@/server/services/settingsService';

/**
 * Nút nhắn tin nổi ở góc phải dưới mọi trang public: Zalo, Messenger, WhatsApp.
 * Đường dẫn lấy từ Admin → Cấu hình; Messenger suy ra từ link trang Facebook.
 * Kênh nào không có đường dẫn thì nút đó không hiện.
 */

const TEXT = {
  vi: {
    nav: 'Nhắn tin với Lotus Golf',
    via: (app: string) => `Nhắn tin cho Lotus Golf qua ${app}`,
  },
  en: { nav: 'Chat with Lotus Golf', via: (app: string) => `Message Lotus Golf on ${app}` },
  ko: { nav: 'Lotus Golf와 채팅하기', via: (app: string) => `${app}(으)로 Lotus Golf에 문의하기` },
};

/** Mã trang Facebook, để mở thẳng khung chat trên máy tính (xem openOnDesktop). */
const FACEBOOK_PAGE_IDS: Record<string, string> = { anphulotusgolf: '109122648840320' };

/** "https://www.facebook.com/anphulotusgolf" → "anphulotusgolf"; link dạng khác → null. */
function facebookPage(url: string): string | null {
  const name = url.match(
    /^https?:\/\/(?:www\.|m\.|web\.)?facebook\.com\/([\w.-]+)\/?(?:[?#].*)?$/i,
  )?.[1];
  return name && name !== 'profile.php' ? name : null;
}

interface Channel {
  name: string;
  href: string;
  /** Trên máy tính, m.me chuyển sang messenger.com và hỏi mật khẩu lại; facebook.com dùng đăng nhập sẵn có. */
  desktopHref?: string;
  className: string;
  icon: ReactNode;
}

function openOnDesktop(e: MouseEvent<HTMLAnchorElement>, desktopHref?: string) {
  if (desktopHref && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    e.currentTarget.href = desktopHref;
  }
}

export function ChatFloat({
  contact,
}: {
  contact: Pick<ContactSettings, 'zalo' | 'whatsapp' | 'facebook'>;
}) {
  const { lang, path } = useSiteLang();
  const t = TEXT[lang];
  const page = facebookPage(contact.facebook);
  const pageId = page ? FACEBOOK_PAGE_IDS[page.toLowerCase()] : undefined;

  const channels: Channel[] = [];
  if (contact.zalo) {
    channels.push({
      name: 'Zalo',
      href: contact.zalo,
      className: 'bg-[#0068ff]',
      icon: (
        <span className="text-[15px] leading-none font-extrabold tracking-tight md:text-[17px]">
          Zalo
        </span>
      ),
    });
  }
  if (page) {
    channels.push({
      name: 'Messenger',
      href: `https://m.me/${page}`,
      desktopHref: pageId ? `https://www.facebook.com/messages/t/${pageId}/` : undefined,
      className: 'bg-[linear-gradient(135deg,#00b2ff_0%,#006aff_45%,#a033ff_80%,#ff5c87_100%)]',
      icon: (
        <svg viewBox="0 0 24 24" fill="currentColor" className="size-[26px] md:size-[30px]">
          <path
            fillRule="evenodd"
            d="M12 2C6.4 2 2 6.1 2 11.6c0 2.9 1.2 5.4 3.2 7.1.2.1.3.4.3.6l.1 1.8c0 .6.6.9 1.1.7l2-.9c.2-.1.4-.1.6 0 .9.3 1.8.4 2.7.4 5.6 0 10-4.1 10-9.6S17.6 2 12 2zM6.5 14.3l3.2-5.1c.5-.8 1.6-1 2.3-.4l2.5 1.9c.2.2.6.2.8 0l3.4-2.6c.5-.4 1.1.2.8.7l-3.2 5.1c-.5.8-1.6 1-2.3.4l-2.5-1.9a.6.6 0 0 0-.8 0l-3.4 2.6c-.5.4-1.1-.2-.8-.7z"
          />
        </svg>
      ),
    });
  }
  if (contact.whatsapp) {
    channels.push({
      name: 'WhatsApp',
      href: contact.whatsapp,
      className: 'bg-[#25d366]',
      icon: (
        <svg viewBox="0 0 24 24" fill="currentColor" className="size-[26px] md:size-[30px]">
          <path d="M12 2.2A9.7 9.7 0 0 0 3.6 16.8L2.3 21.7l5-1.3A9.7 9.7 0 1 0 12 2.2zm0 17.7c-1.5 0-3-.4-4.2-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8 8 0 1 1 12 19.9zm4.4-6c-.2-.1-1.4-.7-1.7-.8-.2-.1-.4-.1-.5.1l-.8 1c-.1.2-.3.2-.5.1a6.6 6.6 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.5-.4h-.5a.9.9 0 0 0-.7.3 2.8 2.8 0 0 0-.9 2.1c0 1.2.9 2.4 1 2.6.1.2 1.8 2.7 4.3 3.8 1.6.7 2.2.7 3 .6.5-.1 1.4-.6 1.6-1.1.2-.6.2-1 .1-1.1l-.5-.3z" />
        </svg>
      ),
    });
  }

  // Trang Đặt lịch: cụm nút lấn vào giá và nút "Gửi yêu cầu" → không hiện, trang đó đã có số gọi trực tiếp.
  if (!channels.length || path.startsWith('/dat-lich')) return null;

  return (
    <nav
      aria-label={t.nav}
      className="no-print fixed right-3 bottom-[calc(1rem+env(safe-area-inset-bottom))] z-30 grid justify-items-end gap-2.5 md:right-6 md:bottom-6 md:gap-3"
    >
      {channels.map((c) => (
        <a
          key={c.name}
          href={c.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={t.via(c.name)}
          onClick={(e) => openOnDesktop(e, c.desktopHref)}
          className={cn(
            'group relative grid size-12 place-items-center rounded-full text-white shadow-[0_8px_22px_rgb(8_28_42/0.3)] transition-transform hover:-translate-y-0.5 focus-visible:ring-3 focus-visible:ring-[var(--color-champagne-400)] focus-visible:ring-offset-2 focus-visible:outline-none motion-reduce:transition-none motion-reduce:hover:translate-y-0 md:size-14',
            c.className,
          )}
        >
          <span
            aria-hidden
            className="pointer-events-none absolute top-1/2 right-[calc(100%+10px)] hidden -translate-y-1/2 rounded-full bg-[var(--color-navy-900)] px-3 py-1.5 text-sm font-medium whitespace-nowrap opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100 md:block"
          >
            {c.name}
          </span>
          <span aria-hidden>{c.icon}</span>
        </a>
      ))}
    </nav>
  );
}
