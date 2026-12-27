/** Ngày hôm nay theo giờ Việt Nam, dạng "2026-12-29". */
const todayVN = () =>
  new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Ho_Chi_Minh' }).format(new Date());

/**
 * Còn hiện hay đã hết hạn. `until` = ngày cuối cùng còn hiện (YYYY-MM-DD); trống = luôn hiện.
 * Trang dùng hàm này cần `export const revalidate` để trang dựng sẵn được làm mới khi qua ngày.
 */
export const isActiveUntil = (until?: string) => !until || todayVN() <= until;
