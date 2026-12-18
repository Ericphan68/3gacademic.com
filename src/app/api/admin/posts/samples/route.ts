import { revalidatePath } from 'next/cache';
import { NextResponse } from 'next/server';

import { SAMPLE_POSTS } from '@/data/sample-posts';
import { getAdminSession } from '@/server/auth/current-admin';
import { roleHasPermission } from '@/server/rbac';
import { insertSamplePosts } from '@/server/services/postService';

/** Admin → Tin tức → "Thêm bài mẫu": chèn các bài mẫu chưa có (không ghi đè bài cũ). */
export async function POST() {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: 'Chưa đăng nhập.' }, { status: 401 });
  if (!roleHasPermission(session.role, 'content.update')) {
    return NextResponse.json({ error: 'Không có quyền quản lý bài viết.' }, { status: 403 });
  }
  try {
    const result = await insertSamplePosts(SAMPLE_POSTS);
    revalidatePath('/thu-vien');
    return NextResponse.json({ ok: true, ...result });
  } catch {
    return NextResponse.json({ error: 'Lỗi thêm bài mẫu.' }, { status: 500 });
  }
}
