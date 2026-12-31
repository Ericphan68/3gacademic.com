import { revalidatePath } from 'next/cache';
import { after, NextResponse } from 'next/server';
import { z } from 'zod';

import { TIME_SLOTS } from '@/data/catalog';
import { isValidPhone, normalizePhone } from '@/lib/phone';
import {
  createBookingRequest,
  notifyStaffOfBookingRequest,
} from '@/server/services/bookingRequestService';
import { getCatalog } from '@/server/services/serviceCatalogService';

/** Khách gửi yêu cầu đặt lịch — không cần đăng nhập. Nhân viên gọi xác nhận sau. */
const schema = z.object({
  serviceId: z.string().trim().min(1).max(60),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Ngày không hợp lệ'),
  time: z.string().refine((t) => TIME_SLOTS.includes(t), 'Giờ không hợp lệ'),
  people: z
    .number()
    .int()
    .min(1, 'Ít nhất 1 người')
    .max(30, 'Tối đa 30 người — nhóm lớn hơn vui lòng gọi hotline'),
  clubRental: z.boolean(),
  fullName: z.string().trim().min(2, 'Vui lòng nhập họ tên').max(80),
  phone: z.string().refine(isValidPhone, 'Số điện thoại không hợp lệ').transform(normalizePhone),
  email: z
    .string()
    .trim()
    .min(1, 'Vui lòng nhập email')
    .email('Email chưa đúng định dạng')
    .max(160),
  address: z.string().trim().max(200).default(''),
  note: z.string().trim().max(500).default(''),
  /** Bẫy bot: ô ẩn, người thật luôn để trống. */
  website: z.string().max(0).optional(),
});

/** Hôm nay theo giờ Việt Nam, dạng YYYY-MM-DD. */
function todayVN(): string {
  return new Date(Date.now() + 7 * 3600_000).toISOString().slice(0, 10);
}

export async function POST(req: Request) {
  const parsed = schema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? 'Dữ liệu không hợp lệ.' },
      { status: 400 },
    );
  }
  const { website: _honeypot, ...input } = parsed.data;
  void _honeypot;

  if (input.date < todayVN()) {
    return NextResponse.json({ error: 'Vui lòng chọn ngày từ hôm nay trở đi.' }, { status: 400 });
  }

  try {
    const catalog = await getCatalog();
    const { id, total } = await createBookingRequest(catalog, input);
    revalidatePath('/admin/booking-requests');
    // Báo nhân viên qua Telegram — chạy sau khi trả lời khách.
    after(() => notifyStaffOfBookingRequest(catalog, input, total));
    return NextResponse.json({ ok: true, id, total });
  } catch (e) {
    if (e instanceof Error && e.message === 'UNKNOWN_SERVICE') {
      return NextResponse.json(
        { error: 'Dịch vụ không còn khả dụng. Vui lòng chọn lại.' },
        { status: 400 },
      );
    }
    return NextResponse.json(
      { error: 'Chưa gửi được yêu cầu. Vui lòng thử lại hoặc gọi hotline.' },
      { status: 500 },
    );
  }
}
