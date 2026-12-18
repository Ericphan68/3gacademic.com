/**
 * Số điện thoại khách để lại khi đặt lịch / đặt bàn.
 *
 * Nhận:
 *  - số Việt Nam: 0901234567, +84901234567 (có thể có dấu cách, chấm, gạch)
 *  - số nước ngoài dạng quốc tế: +82 10 1234 5678, +1 415 555 0100…
 * Dùng chung cho form (client) và API (server) để hai bên luôn khớp.
 */

/** Bỏ dấu cách, chấm, gạch, ngoặc. */
export const normalizePhone = (raw: string) => raw.replace(/[\s.\-()]/g, '');

const VN = /^(0|\+84)\d{9,10}$/;
const INTERNATIONAL = /^\+[1-9]\d{7,14}$/;

export function isValidPhone(raw: string): boolean {
  const phone = normalizePhone(raw);
  return VN.test(phone) || INTERNATIONAL.test(phone);
}
