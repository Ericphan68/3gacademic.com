import { revalidatePath } from 'next/cache';
import { NextResponse } from 'next/server';

import { getAdminSession } from '@/server/auth/current-admin';
import { roleHasPermission } from '@/server/rbac';
import { catalogSchema, saveCatalog } from '@/server/services/serviceCatalogService';

export async function PUT(req: Request) {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: 'Chưa đăng nhập.' }, { status: 401 });
  if (!roleHasPermission(session.role, 'content.update')) {
    return NextResponse.json({ error: 'Không có quyền sửa dịch vụ & giá.' }, { status: 403 });
  }

  const parsed = catalogSchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) {
    const issue = parsed.error.issues[0];
    return NextResponse.json(
      { error: issue ? `Dữ liệu chưa hợp lệ (${issue.path.join('.')}): ${issue.message}` : 'Dữ liệu không hợp lệ.' },
      { status: 400 },
    );
  }

  try {
    await saveCatalog(parsed.data);
    // Giá/thực đơn/khuyến mãi hiện ở trang chủ và nhiều trang con.
    revalidatePath('/', 'layout');
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: 'Lỗi lưu dữ liệu.' }, { status: 500 });
  }
}
