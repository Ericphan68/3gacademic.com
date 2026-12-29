import 'server-only';

import { Prisma } from '@prisma/client';

import { SITE } from '@/constants/site';
import { LEAD_TYPE_LABEL, leadDetails, type LeadDetail } from '@/lib/lead-details';
import { prisma } from '@/server/db';
import { notifyTelegram } from '@/server/services/telegramService';

/**
 * Yêu cầu từ các form public (liên hệ, doanh nghiệp, tour đoàn, đại lý).
 * Ghi thêm vào DB song song với localStorage; đọc cho Admin.
 */

export interface CreateLeadInput {
  type: string;
  summary: string;
  payload?: Record<string, unknown>;
}

const str = (v: unknown): string | null =>
  typeof v === 'string' && v.trim() ? v.trim().slice(0, 200) : null;

export async function createLead(input: CreateLeadInput): Promise<{ id: string }> {
  const pl = input.payload ?? {};
  const lead = await prisma.lead.create({
    data: {
      type: input.type.slice(0, 40),
      summary: input.summary.slice(0, 300),
      name: str(pl.contactName ?? pl.fullName ?? pl.name),
      phone: str(pl.phone),
      email: str(pl.email),
      payload: pl as Prisma.InputJsonObject,
    },
    select: { id: true },
  });
  return lead;
}

/** Báo nhân viên qua Telegram khi có khách nhắn. Không ném lỗi. */
export async function notifyStaffOfLead(input: CreateLeadInput): Promise<void> {
  const pl = input.payload ?? {};
  const contact = [
    ['Khách', str(pl.contactName ?? pl.fullName ?? pl.name)],
    ['Điện thoại', str(pl.phone)],
    ['Email', str(pl.email)],
  ].filter((row): row is LeadDetail => Boolean(row[1]));
  const details = leadDetails(pl);
  await notifyTelegram(
    [
      `💬 ${LEAD_TYPE_LABEL[input.type] ?? 'Yêu cầu mới'} — khách mới trên website`,
      // Form không có nội dung riêng (ví dụ đăng ký nhận tin) thì dùng dòng tóm tắt.
      ...(details.length ? [] : [input.summary]),
      '',
      ...[...contact, ...details].map(([k, v]) => `${k}: ${v}`),
      '',
      `Trả lời xong, đánh dấu tại: ${SITE.url}/admin/registrations`,
    ].join('\n'),
  );
}

export interface AdminLeadRow {
  id: string;
  type: string;
  summary: string;
  name: string | null;
  phone: string | null;
  email: string | null;
  /** Nội dung khách viết trong form, đã diễn giải thành từng dòng. */
  details: LeadDetail[];
  handled: boolean;
  createdAt: string;
}

export async function listLeads(limit = 300): Promise<AdminLeadRow[]> {
  try {
    const rows = await prisma.lead.findMany({
      // Yêu cầu đặt lịch có trang riêng (/admin/booking-requests).
      where: { type: { not: 'dat-lich' } },
      orderBy: { createdAt: 'desc' },
      take: limit,
      select: {
        id: true,
        type: true,
        summary: true,
        name: true,
        phone: true,
        email: true,
        payload: true,
        handled: true,
        createdAt: true,
      },
    });
    return rows.map(({ payload, ...r }) => ({
      ...r,
      details: leadDetails(payload),
      createdAt: r.createdAt.toISOString(),
    }));
  } catch {
    return [];
  }
}

export async function setLeadHandled(id: string, handled: boolean) {
  return prisma.lead.update({ where: { id }, data: { handled } });
}
