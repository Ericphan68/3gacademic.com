import 'server-only';

import { Prisma } from '@prisma/client';

import { prisma } from '@/server/db';

/**
 * Thanh thông báo trên cùng website, sửa trong Admin.
 * Đọc từ bảng ContentSection (page HOME). Luôn fallback về hằng số nên
 * public không bao giờ vỡ nếu DB lỗi/thiếu.
 */

export interface AnnouncementContent {
  enabled: boolean;
  text: string;
  ctaText: string;
  ctaLink: string;
}

export interface HomeContent {
  announcement: AnnouncementContent;
}

const FALLBACK: HomeContent = {
  announcement: {
    enabled: true,
    text: 'Founder Membership đang mở bán với số lượng giới hạn.',
    ctaText: 'Xem ưu đãi',
    ctaLink: '/membership',
  },
};

const str = (v: unknown, fallback: string): string =>
  typeof v === 'string' && v.length > 0 ? v : fallback;

export async function getHomeContent(): Promise<HomeContent> {
  try {
    const page = await prisma.contentPage.findUnique({
      where: { key: 'HOME' },
      include: { sections: { where: { key: { in: ['announcement'] } } } },
    });
    const byKey = new Map((page?.sections ?? []).map((s) => [s.key, (s.data ?? {}) as Record<string, unknown>]));
    const a = byKey.get('announcement') ?? {};

    return {
      announcement: {
        enabled: a.enabled === undefined ? true : Boolean(a.enabled),
        text: str(a.text, FALLBACK.announcement.text),
        ctaText: str(a.ctaText, FALLBACK.announcement.ctaText),
        ctaLink: str(a.ctaLink, FALLBACK.announcement.ctaLink),
      },
    };
  } catch {
    return FALLBACK;
  }
}

/** Ghi đè nội dung thanh thông báo. */
export async function updateAnnouncement(data: AnnouncementContent) {
  const key = 'announcement';
  const page = await prisma.contentPage.upsert({
    where: { key: 'HOME' },
    update: {},
    create: { key: 'HOME', title: 'Trang chủ' },
  });

  const existing = await prisma.contentSection.findUnique({
    where: { pageId_key: { pageId: page.id, key } },
  });
  const base = (existing?.data ?? {}) as Record<string, unknown>;
  const merged = { ...base, ...data } as Prisma.InputJsonObject;

  await prisma.contentSection.upsert({
    where: { pageId_key: { pageId: page.id, key } },
    update: { data: merged },
    create: {
      pageId: page.id,
      key,
      label: 'Announcement bar',
      data: merged,
    },
  });
}
