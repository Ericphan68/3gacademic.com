import { FooterBody } from './footer-body';

import { getContactSettings } from '@/server/services/settingsService';

/** Chân trang: lấy thông tin liên hệ ở server, phần hiển thị theo ngôn ngữ ở client. */
export async function Footer() {
  const contact = await getContactSettings();
  return <FooterBody contact={contact} />;
}
