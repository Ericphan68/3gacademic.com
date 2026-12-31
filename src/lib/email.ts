/** Kiểm tra nhanh định dạng email ở trình duyệt (máy chủ kiểm tra lại bằng zod). */
export const isValidEmail = (value: string): boolean =>
  /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value.trim());
