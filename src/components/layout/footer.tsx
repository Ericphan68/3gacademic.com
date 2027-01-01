import { FooterBody } from './footer-body';

import { getContactSettings } from '@/server/services/settingsService';

/** Chân trang: lấy thông tin liên hệ ở server, phần hiển thị theo ngôn ngữ ở client. */
export async function Footer() {
  const contact = await getContactSettings();
  // Năm bản quyền theo giờ Việt Nam, tự sang năm mới.
  const year = Number(
    new Intl.DateTimeFormat('en', { year: 'numeric', timeZone: 'Asia/Ho_Chi_Minh' }).format(
      new Date(),
    ),
  );
  return <FooterBody contact={contact} year={year} />;
}
