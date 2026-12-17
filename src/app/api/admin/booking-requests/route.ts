import { revalidatePath } from 'next/cache';
import { NextResponse } from 'next/server';
import { z } from 'zod';

import { getAdminSession } from '@/server/auth/current-admin';
import { roleHasPermission } from '@/server/rbac';
import { BOOKING_REQUEST_STATUSES, setBookingRequestStatus } from '@/server/services/bookingRequestService';

const schema = z.object({
  id: z.string().trim().min(1),
  status: z.enum(BOOKING_REQUEST_STATUSES),
});

export async function PATCH(req: Request) {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: 'Chưa đăng nhập.' }, { status: 401 });
  if (!roleHasPermission(session.role, 'booking.update')) {
    return NextResponse.json({ error: 'Không có quyền cập nhật đặt lịch.' }, { status: 403 });
  }

  const parsed = schema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: 'Dữ liệu không hợp lệ.' }, { status: 400 });

  try {
    await setBookingRequestStatus(parsed.data.id, parsed.data.status);
    revalidatePath('/admin/booking-requests');
    return NextResponse.json({ ok: true });
  } catch (e) {
    if (e instanceof Error && e.message === 'NOT_FOUND') {
      return NextResponse.json({ error: 'Không tìm thấy yêu cầu.' }, { status: 404 });
    }
    return NextResponse.json({ error: 'Lỗi cập nhật.' }, { status: 500 });
  }
}
