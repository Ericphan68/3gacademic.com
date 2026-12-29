/**
 * Diễn giải nội dung khách gửi từ các form (payload của bảng Lead) thành các
 * dòng dễ đọc. Dùng chung cho Admin → Liên hệ và tin báo Telegram.
 */

export const LEAD_TYPE_LABEL: Record<string, string> = {
  contact: 'Liên hệ',
  corporate: 'Doanh nghiệp',
  'tour-group': 'Tour đoàn',
  agency: 'Đại lý',
  intro: 'Khách vào web',
};

const FIELD_LABEL: [key: string, label: string][] = [
  ['topic', 'Chủ đề'],
  ['message', 'Nội dung'],
  ['company', 'Công ty'],
  ['organization', 'Đơn vị'],
  ['taxCode', 'Mã số thuế'],
  ['packageName', 'Gói'],
  ['pax', 'Số khách'],
  ['headcount', 'Số người'],
  ['travelDate', 'Ngày đi'],
  ['preferredDate', 'Ngày mong muốn'],
  ['budget', 'Ngân sách'],
  ['objective', 'Mục tiêu'],
  ['marketFocus', 'Thị trường'],
  ['monthlyVolume', 'Lượng khách mỗi tháng'],
  ['occupation', 'Nghề nghiệp'],
  ['level', 'Trình độ'],
  ['fnb', 'Ăn uống'],
  ['branding', 'Trang trí thương hiệu'],
  ['coach', 'Huấn luyện viên'],
  ['note', 'Ghi chú'],
];

export type LeadDetail = [label: string, value: string];

/** Payload đến từ form công khai nên không tin kiểu dữ liệu: chỉ nhận chữ, số, có/không. */
export function leadDetails(payload: unknown): LeadDetail[] {
  if (!payload || typeof payload !== 'object') return [];
  const data = payload as Record<string, unknown>;
  const out: LeadDetail[] = [];
  for (const [key, label] of FIELD_LABEL) {
    const v = data[key];
    if (v === true) out.push([label, 'Có']);
    else if (typeof v === 'number') out.push([label, String(v)]);
    else if (typeof v === 'string' && v.trim()) out.push([label, v.trim().slice(0, 1500)]);
  }
  return out;
}
