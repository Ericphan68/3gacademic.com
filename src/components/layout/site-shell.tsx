import { AnnouncementBar } from './announcement-bar';
import { ChatFloat } from './chat-float';
import { Footer } from './footer';
import { Header } from './header';
import { PriceConverter } from './price-converter';
import { SearchDialog } from './search-dialog';
import { SkipLink } from './skip-link';
import { SmartAssistant } from './smart-assistant';

import { JsonLd } from '@/components/common/json-ld';
import type { Catalog } from '@/data/catalog';
import { GolfQuickBook } from '@/features/booking-request/golf-quick-book';
import { IntroExperience } from '@/features/intro/intro-experience';
import type { GolfBookingService } from '@/features/restaurant/reservation-form';
import { localizeCatalog, priceTextFor } from '@/lib/i18n/translate-catalog';
import { SITE_LANGS, type SiteLang } from '@/lib/i18n/site';
import { localBusinessJsonLd } from '@/lib/seo';
import { getHomeContent } from '@/server/services/contentService';
import { getCatalog } from '@/server/services/serviceCatalogService';
import { getContactSettings, getUsdRate } from '@/server/services/settingsService';

/**
 * Cổng chào khi mở website (video giới thiệu → form → chào mừng).
 * TẠM ẨN — đổi thành `true` để bật lại.
 */
const SHOW_INTRO: boolean = false;

/**
 * Tìm kiếm toàn site và Smart Assistant đang trỏ tới nội dung cũ (hội viên,
 * voucher, HLV...). TẠM ẨN trong bản tối giản — đổi thành `true` để bật lại.
 */
const SHOW_SEARCH_AND_ASSISTANT: boolean = false;

/** Các gói golf đặt được qua khung đặt nhanh, theo từng ngôn ngữ (tên, giá đã dịch). */
function golfBookingServices(raw: Catalog): Record<SiteLang, GolfBookingService[]> {
  return Object.fromEntries(
    SITE_LANGS.map((lang) => {
      const catalog = localizeCatalog(raw, lang);
      const { clubRental } = catalog;
      const list = catalog.services.flatMap((s): GolfBookingService[] =>
        s.visible && (s.group === 'play' || s.group === 'lesson')
          ? [
              {
                id: s.id,
                group: s.group,
                name: s.name,
                price: s.price,
                priceText: s.price
                  ? `${priceTextFor(lang, s.price)} / ${s.unit}`
                  : priceTextFor(lang, 0),
                freeEvery: s.freeEvery,
                clubRental:
                  s.group === 'play' && clubRental.visible
                    ? {
                        price: clubRental.price,
                        text: clubRental.price
                          ? `${priceTextFor(lang, clubRental.price)} / ${clubRental.unit}`
                          : priceTextFor(lang, 0),
                        description: clubRental.description,
                      }
                    : null,
              },
            ]
          : [],
      );
      return [lang, list];
    }),
  ) as Record<SiteLang, GolfBookingService[]>;
}

/** Khung layout dùng cho toàn bộ trang public. */
export async function SiteShell({ children }: { children: React.ReactNode }) {
  const [{ announcement }, contact, catalog, usdRate] = await Promise.all([
    getHomeContent(),
    getContactSettings(),
    getCatalog(),
    getUsdRate(),
  ]);
  return (
    <>
      <JsonLd data={localBusinessJsonLd(contact)} />
      <SkipLink />
      <AnnouncementBar
        text={announcement.text}
        ctaText={announcement.ctaText}
        ctaLink={announcement.ctaLink}
        enabled={announcement.enabled}
      />
      <Header usdRate={usdRate} />
      <main id="main-content" className="min-h-[60vh]">
        {children}
      </main>
      <Footer />
      <ChatFloat
        contact={{ zalo: contact.zalo, whatsapp: contact.whatsapp, facebook: contact.facebook }}
      />
      <PriceConverter rate={usdRate} />
      <GolfQuickBook services={golfBookingServices(catalog)} hotline={contact.hotline} />
      {SHOW_SEARCH_AND_ASSISTANT && <SearchDialog />}
      {SHOW_SEARCH_AND_ASSISTANT && <SmartAssistant />}
      {SHOW_INTRO && <IntroExperience />}
    </>
  );
}
