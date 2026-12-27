import { AnnouncementBar } from './announcement-bar';
import { ChatFloat } from './chat-float';
import { Footer } from './footer';
import { Header } from './header';
import { SearchDialog } from './search-dialog';
import { SkipLink } from './skip-link';
import { SmartAssistant } from './smart-assistant';

import { IntroExperience } from '@/features/intro/intro-experience';
import { getHomeContent } from '@/server/services/contentService';
import { getContactSettings } from '@/server/services/settingsService';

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

/** Khung layout dùng cho toàn bộ trang public. */
export async function SiteShell({ children }: { children: React.ReactNode }) {
  const [{ announcement }, contact] = await Promise.all([getHomeContent(), getContactSettings()]);
  return (
    <>
      <SkipLink />
      <AnnouncementBar
        text={announcement.text}
        ctaText={announcement.ctaText}
        ctaLink={announcement.ctaLink}
        enabled={announcement.enabled}
      />
      <Header />
      <main id="main-content" className="min-h-[60vh]">
        {children}
      </main>
      <Footer />
      <ChatFloat
        contact={{ zalo: contact.zalo, whatsapp: contact.whatsapp, facebook: contact.facebook }}
      />
      {SHOW_SEARCH_AND_ASSISTANT && <SearchDialog />}
      {SHOW_SEARCH_AND_ASSISTANT && <SmartAssistant />}
      {SHOW_INTRO && <IntroExperience />}
    </>
  );
}
