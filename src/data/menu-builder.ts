import type { MenuItem } from '@/data/catalog';

/**
 * Một dòng thực đơn: [tên, giá, đơn vị, mô tả, ẩn?].
 * Giá là số → hiển thị "189.000đ"; là chuỗi → hiển thị nguyên văn
 * ("289.000đ / 575.000đ", "450.000đ / kg", "Theo thời giá").
 */
export type MenuRow = [
  name: string,
  price: number | string,
  unit?: string,
  description?: string,
  hidden?: boolean,
];

/** Số đầu tiên trong chuỗi giá ("289.000đ / 575.000đ" → 289000); "Theo thời giá" → 0. */
function firstNumber(label: string): number {
  const match = label.match(/\d[\d.]*/);
  return match ? Number(match[0].replace(/\./g, '')) : 0;
}

/** Biến { "Nhóm món": [dòng, …] } thành danh sách MenuItem (giữ đúng thứ tự nhóm). */
export function buildMenu(idPrefix: string, groups: Record<string, MenuRow[]>): MenuItem[] {
  return Object.entries(groups).flatMap(([category, rows], ci) =>
    rows.map(([name, price, unit, description, hidden], i) => ({
      id: `${idPrefix}-${ci + 1}-${i + 1}`,
      name,
      category,
      price: typeof price === 'number' ? price : firstNumber(price),
      ...(typeof price === 'string' ? { priceLabel: price } : {}),
      ...(unit ? { unit } : {}),
      description: description ?? '',
      visible: !hidden,
    })),
  );
}

/** Gắn ảnh mặc định theo tên món (chỉ những món có ảnh minh hoạ phù hợp). */
export function withImages(menu: MenuItem[], images: Record<string, string>): MenuItem[] {
  return menu.map((item) => (images[item.name] ? { ...item, image: images[item.name] } : item));
}
