import { revalidatePath } from 'next/cache';
import { NextResponse } from 'next/server';
import { z } from 'zod';

import { getAdminSession } from '@/server/auth/current-admin';
import { roleHasPermission } from '@/server/rbac';
import {
  connectTelegram,
  disconnectTelegram,
  findTelegramChats,
  sendTelegramTest,
  TELEGRAM_TOKEN_PATTERN,
} from '@/server/services/telegramService';

const token = z.string().trim().regex(TELEGRAM_TOKEN_PATTERN);

const schema = z.discriminatedUnion('action', [
  z.object({ action: z.literal('find'), token }),
  z.object({ action: z.literal('connect'), token, chatId: z.string().regex(/^-?\d{1,20}$/) }),
  z.object({ action: z.literal('test') }),
  z.object({ action: z.literal('disconnect') }),
]);

/** Kết nối Telegram nhận tin báo khách mới (Admin → Cấu hình). */
export async function POST(req: Request) {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: 'Chưa đăng nhập.' }, { status: 401 });
  if (!roleHasPermission(session.role, 'setting.update')) {
    return NextResponse.json({ error: 'Không có quyền sửa cấu hình.' }, { status: 403 });
  }

  const parsed = schema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json(
      { error: 'Mã bot chưa đúng dạng. Hãy chép nguyên dòng mã từ @BotFather.' },
      { status: 400 },
    );
  }

  const input = parsed.data;
  try {
    if (input.action === 'disconnect') {
      await disconnectTelegram();
      revalidatePath('/admin', 'layout');
      return NextResponse.json({ ok: true });
    }
    const result =
      input.action === 'find'
        ? await findTelegramChats(input.token)
        : input.action === 'connect'
          ? await connectTelegram(input.token, input.chatId)
          : await sendTelegramTest();
    if ('error' in result) return NextResponse.json(result, { status: 400 });
    if (input.action === 'connect') revalidatePath('/admin', 'layout');
    return NextResponse.json(result);
  } catch {
    return NextResponse.json({ error: 'Chưa lưu được. Vui lòng thử lại.' }, { status: 500 });
  }
}
