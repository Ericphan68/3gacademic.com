import { revalidatePath } from 'next/cache';
import { NextResponse } from 'next/server';
import { z } from 'zod';

import { getAdminSession } from '@/server/auth/current-admin';
import { roleHasPermission } from '@/server/rbac';
import { updateAnnouncement } from '@/server/services/contentService';

const schema = z.object({
  announcement: z.object({
    enabled: z.boolean(),
    text: z.string().trim().max(200),
    ctaText: z.string().trim().max(60),
    ctaLink: z.string().trim().max(200),
  }),
});

export async function PUT(req: Request) {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: 'Chưa đăng nhập.' }, { status: 401 });
  if (!roleHasPermission(session.role, 'content.update')) {
    return NextResponse.json({ error: 'Không có quyền sửa nội dung.' }, { status: 403 });
  }

  const parsed = schema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json({ error: 'Dữ liệu không hợp lệ.' }, { status: 400 });
  }

  await updateAnnouncement(parsed.data.announcement);

  // Thanh thông báo hiện ở mọi trang → làm mới toàn site.
  revalidatePath('/', 'layout');

  return NextResponse.json({ ok: true });
}
