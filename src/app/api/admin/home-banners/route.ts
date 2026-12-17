import { revalidatePath } from 'next/cache';
import { NextResponse } from 'next/server';

import { getAdminSession } from '@/server/auth/current-admin';
import { roleHasPermission } from '@/server/rbac';
import { homeBannersSchema, saveHomeBanners } from '@/server/services/homeBannerService';

export async function PUT(req: Request) {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: 'Chưa đăng nhập.' }, { status: 401 });
  if (!roleHasPermission(session.role, 'content.update')) {
    return NextResponse.json({ error: 'Không có quyền sửa banner.' }, { status: 403 });
  }

  const parsed = homeBannersSchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) {
    const issue = parsed.error.issues[0];
    return NextResponse.json({ error: issue?.message ?? 'Dữ liệu không hợp lệ.' }, { status: 400 });
  }

  try {
    await saveHomeBanners(parsed.data);
    revalidatePath('/');
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: 'Lỗi lưu banner.' }, { status: 500 });
  }
}
