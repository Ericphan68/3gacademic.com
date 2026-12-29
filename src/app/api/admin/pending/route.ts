import { NextResponse } from 'next/server';

import { getAdminSession } from '@/server/auth/current-admin';
import { getPendingCounts } from '@/server/services/pendingService';

/** Số khách đang chờ — trang Admin hỏi lại mỗi phút để báo khách mới. */
export async function GET() {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: 'Chưa đăng nhập.' }, { status: 401 });
  const counts = await getPendingCounts();
  if (!counts) return NextResponse.json({ error: 'Không đọc được dữ liệu.' }, { status: 503 });
  return NextResponse.json(counts);
}
