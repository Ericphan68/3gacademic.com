import 'server-only';

import { CONTACT, SITE } from '@/constants/site';
import { prisma } from '@/server/db';

/**
 * Cấu hình website (thông tin liên hệ, mạng xã hội...) lưu ở bảng SiteSetting.
 * Public đọc qua getContactSettings() — luôn có fallback về hằng số nên
 * không bao giờ vỡ nếu DB lỗi.
 */

export interface ContactSettings {
  name: string;
  hotline: string;
  email: string;
  address: string;
  /** Link Google Maps của sân (https). */
  mapUrl: string;
  openHours: string;
  zalo: string;
  whatsapp: string;
  facebook: string;
  instagram: string;
  youtube: string;
  tiktok: string;
}

const asString = (value: unknown, fallback: string): string =>
  typeof value === 'string' && value.length > 0 ? value : fallback;

/** Chỉ nhận link https — link này được gắn vào nút bấm trên toàn website. */
const httpsOnly = (value: unknown, fallback: string): string =>
  typeof value === 'string' && /^https:\/\/\S+$/.test(value) ? value : fallback;

/** Link Zalo mẫu có sẵn từ lúc dựng web, đã lỡ lưu vào Cấu hình — coi như chưa nhập. */
const DEMO_ZALO = 'https://zalo.me/lotusgolf';

export async function getContactSettings(): Promise<ContactSettings> {
  try {
    const rows = await prisma.siteSetting.findMany({
      where: {
        key: {
          in: [
            'site.name',
            'site.hotline',
            'site.email',
            'site.address',
            'site.mapUrl',
            'site.openHours',
            'social.zalo',
            'social.whatsapp',
            'social.facebook',
            'social.instagram',
            'social.youtube',
            'social.tiktok',
          ],
        },
      },
    });
    const map = new Map(rows.map((r) => [r.key, r.value]));
    if (map.get('social.zalo') === DEMO_ZALO) map.delete('social.zalo');
    return {
      name: asString(map.get('site.name'), SITE.name),
      hotline: asString(map.get('site.hotline'), CONTACT.hotline),
      email: asString(map.get('site.email'), CONTACT.email),
      address: asString(map.get('site.address'), CONTACT.addressLine),
      mapUrl: httpsOnly(map.get('site.mapUrl'), CONTACT.mapUrl),
      openHours: asString(map.get('site.openHours'), CONTACT.openHours),
      zalo: asString(map.get('social.zalo'), CONTACT.zalo),
      whatsapp: asString(map.get('social.whatsapp'), CONTACT.whatsapp),
      facebook: asString(map.get('social.facebook'), ''),
      instagram: asString(map.get('social.instagram'), ''),
      youtube: asString(map.get('social.youtube'), ''),
      tiktok: asString(map.get('social.tiktok'), ''),
    };
  } catch {
    return {
      name: SITE.name,
      hotline: CONTACT.hotline,
      email: CONTACT.email,
      address: CONTACT.addressLine,
      mapUrl: CONTACT.mapUrl,
      openHours: CONTACT.openHours,
      zalo: CONTACT.zalo,
      whatsapp: CONTACT.whatsapp,
      facebook: '',
      instagram: '',
      youtube: '',
      tiktok: '',
    };
  }
}

export interface BankSettings {
  bankName: string;
  accountNumber: string;
  accountHolder: string;
  branch: string;
}

/** Thông tin ngân hàng công ty để hiển thị cho khách chuyển khoản nạp ví. */
export async function getBankSettings(): Promise<BankSettings> {
  try {
    const rows = await prisma.siteSetting.findMany({
      where: { key: { in: ['bank.name', 'bank.account', 'bank.holder', 'bank.branch'] } },
    });
    const map = new Map(rows.map((r) => [r.key, r.value]));
    return {
      bankName: asString(map.get('bank.name'), ''),
      accountNumber: asString(map.get('bank.account'), ''),
      accountHolder: asString(map.get('bank.holder'), ''),
      branch: asString(map.get('bank.branch'), ''),
    };
  } catch {
    return { bankName: '', accountNumber: '', accountHolder: '', branch: '' };
  }
}

/** Tỷ giá mặc định khi chưa nhập trong Admin: 1 USD = 26.000đ. */
export const DEFAULT_USD_RATE = 26_000;

/** Tỷ giá quy đổi giá sang USD trên website (Admin → Cấu hình). */
export async function getUsdRate(): Promise<number> {
  try {
    const row = await prisma.siteSetting.findUnique({ where: { key: 'currency.usdRate' } });
    const rate = Number(String(row?.value ?? '').replace(/[^\d]/g, ''));
    return rate >= 1_000 && rate <= 100_000 ? rate : DEFAULT_USD_RATE;
  } catch {
    return DEFAULT_USD_RATE;
  }
}

/**
 * Mã xác minh Google Search Console (Admin → Cấu hình). Nhận cả thẻ meta dán nguyên
 * lẫn riêng mã trong content="…".
 */
export function parseGoogleVerification(value: unknown): string {
  const text = typeof value === 'string' ? value.trim() : '';
  const code = /content=["']([^"']+)["']/.exec(text)?.[1] ?? text;
  return /^[\w-]{10,100}$/.test(code) ? code : '';
}

export async function getGoogleVerification(): Promise<string> {
  try {
    const row = await prisma.siteSetting.findUnique({ where: { key: 'seo.googleVerification' } });
    return parseGoogleVerification(row?.value);
  } catch {
    return '';
  }
}

/** Cập nhật nhiều cấu hình (upsert theo key). */
export async function updateSettings(entries: { key: string; group: string; value: string }[]) {
  await prisma.$transaction(
    entries.map((e) =>
      prisma.siteSetting.upsert({
        where: { key: e.key },
        update: { value: e.value },
        create: { key: e.key, group: e.group, value: e.value },
      }),
    ),
  );
}
