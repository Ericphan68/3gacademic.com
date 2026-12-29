import 'server-only';

import { z } from 'zod';

import { DEFAULT_CATALOG, type Catalog } from '@/data/catalog';
import { prisma } from '@/server/db';

/**
 * Danh mục dịch vụ (gói chơi, gói học, thực đơn, khuyến mãi) lưu thành MỘT
 * bản JSON trong bảng SiteSetting (key 'catalog'). Không cần migration.
 * DB lỗi/trống/sai định dạng → dùng DEFAULT_CATALOG, website không bao giờ vỡ.
 */

const CATALOG_KEY = 'catalog';

const text = (max: number) => z.string().trim().max(max);
const money = z.number().int().min(0).max(1_000_000_000);

const menuBlock = z.object({
  intro: text(600),
  menu: z
    .array(
      z.object({
        id: z.string().trim().min(1).max(60),
        name: text(120).min(1),
        category: text(60),
        price: money,
        priceLabel: text(80).optional(),
        unit: text(60).optional(),
        description: text(400),
        image: text(300).optional(),
        visible: z.boolean(),
      }),
    )
    .max(400),
});

export const catalogSchema = z.object({
  services: z
    .array(
      z.object({
        id: z.string().trim().min(1).max(60),
        group: z.enum(['play', 'lesson', 'member']),
        name: text(120).min(1),
        price: money,
        unit: text(40),
        description: text(500),
        duration: text(40).optional(),
        freeEvery: z.number().int().min(2).max(30).optional(),
        featured: z.boolean().optional(),
        visible: z.boolean(),
      }),
    )
    .max(50),
  clubRental: z.object({
    price: money,
    unit: text(20),
    description: text(300),
    visible: z.boolean(),
  }),
  // Bản lưu trước khi có trang Cà phê không có `cafe` → dùng mặc định.
  cafe: menuBlock.default(DEFAULT_CATALOG.cafe),
  restaurant: menuBlock,
  promos: z
    .array(
      z.object({
        id: z.string().trim().min(1).max(60),
        title: text(120).min(1),
        description: text(500),
        period: text(120),
        image: text(300).optional(),
        link: text(300)
          .refine(
            (v) => v === '' || /^(\/(?!\/)|https?:\/\/|tel:)/.test(v),
            'Link khuyến mãi không hợp lệ',
          )
          .optional(),
        until: z.iso.date().optional(),
        visible: z.boolean(),
      }),
    )
    .max(30),
}) satisfies z.ZodType<Catalog>;

export async function getCatalog(): Promise<Catalog> {
  try {
    const row = await prisma.siteSetting.findUnique({ where: { key: CATALOG_KEY } });
    if (!row) return DEFAULT_CATALOG;
    const parsed = catalogSchema.safeParse(row.value);
    return parsed.success ? parsed.data : DEFAULT_CATALOG;
  } catch {
    return DEFAULT_CATALOG;
  }
}

export async function saveCatalog(catalog: Catalog): Promise<void> {
  const value = JSON.parse(JSON.stringify(catalog));
  await prisma.siteSetting.upsert({
    where: { key: CATALOG_KEY },
    update: { value },
    create: { key: CATALOG_KEY, group: 'catalog', value },
  });
}
