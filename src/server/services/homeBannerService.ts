import 'server-only';

import { z } from 'zod';

import {
  DEFAULT_HOME_BANNERS,
  MAX_SLIDES,
  TILE_COUNT,
  type HomeBanners,
} from '@/data/home-banners';
import { prisma } from '@/server/db';

/**
 * Banner trang chủ lưu thành MỘT bản JSON trong bảng SiteSetting (key 'homeBanners').
 * DB lỗi/trống/sai định dạng → dùng DEFAULT_HOME_BANNERS.
 */

const KEY = 'homeBanners';

/** Đường dẫn nội bộ (/...) hoặc http(s) — chặn javascript: và các scheme lạ. */
const link = z
  .string()
  .trim()
  .max(300)
  .refine(
    (v) => v === '' || v.startsWith('/') || /^https?:\/\//.test(v),
    'Link phải bắt đầu bằng / hoặc https://',
  );
const image = z
  .string()
  .trim()
  .min(1, 'Thiếu ảnh')
  .max(500)
  .refine((v) => v.startsWith('/') || /^https?:\/\//.test(v), 'Ảnh không hợp lệ');

export const homeBannersSchema = z.object({
  slides: z
    .array(
      z.object({
        id: z.string().trim().min(1).max(60),
        image,
        title: z.string().trim().max(120),
        subtitle: z.string().trim().max(240),
        buttonText: z.string().trim().max(40),
        link,
        until: z.iso.date().optional(),
        visible: z.boolean(),
      }),
    )
    .max(MAX_SLIDES),
  tiles: z
    .array(
      z.object({
        id: z.string().trim().min(1).max(60),
        image,
        title: z.string().trim().max(120),
        label: z.string().trim().max(40),
        link,
        visible: z.boolean(),
      }),
    )
    .max(TILE_COUNT),
}) satisfies z.ZodType<HomeBanners>;

export async function getHomeBanners(): Promise<HomeBanners> {
  try {
    const row = await prisma.siteSetting.findUnique({ where: { key: KEY } });
    if (!row) return DEFAULT_HOME_BANNERS;
    const parsed = homeBannersSchema.safeParse(row.value);
    return parsed.success ? parsed.data : DEFAULT_HOME_BANNERS;
  } catch {
    return DEFAULT_HOME_BANNERS;
  }
}

export async function saveHomeBanners(banners: HomeBanners): Promise<void> {
  const value = JSON.parse(JSON.stringify(banners));
  await prisma.siteSetting.upsert({
    where: { key: KEY },
    update: { value },
    create: { key: KEY, group: 'home', value },
  });
}
