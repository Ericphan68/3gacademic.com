import 'server-only';

import { prisma } from '@/server/db';
import { updateSettings } from '@/server/services/settingsService';

/**
 * Báo nhân viên qua Telegram khi có khách mới. Kết nối trong Admin → Cấu hình.
 * Mã bot (token) là bí mật: chỉ đọc ở server, không trả về trình duyệt, không ghi log.
 */

const KEYS = ['telegram.token', 'telegram.chatId', 'telegram.chatName', 'telegram.bot'] as const;

export const TELEGRAM_TOKEN_PATTERN = /^\d{5,20}:[\w-]{30,100}$/;

interface TelegramConfig {
  token: string;
  chatId: string;
  chatName: string;
  bot: string;
}

/** Phần an toàn để hiện trong Admin (không có token). */
export interface TelegramStatus {
  connected: boolean;
  chatName: string;
  bot: string;
}

export interface TelegramChat {
  id: string;
  name: string;
  isGroup: boolean;
}

interface ApiResult<T> {
  ok: boolean;
  result?: T;
  error_code?: number;
  description?: string;
  parameters?: { migrate_to_chat_id?: number };
}

interface RawChat {
  id: number;
  type: string;
  title?: string;
  first_name?: string;
  last_name?: string;
  username?: string;
}

async function callApi<T>(
  token: string,
  method: string,
  body: Record<string, unknown> = {},
): Promise<ApiResult<T>> {
  try {
    const res = await fetch(`https://api.telegram.org/bot${token}/${method}`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(10_000),
      cache: 'no-store',
    });
    return (await res.json()) as ApiResult<T>;
  } catch {
    // Không ghi lỗi gốc: địa chỉ gọi có chứa token.
    return { ok: false, description: 'NETWORK' };
  }
}

async function getConfig(): Promise<TelegramConfig | null> {
  const rows = await prisma.siteSetting.findMany({ where: { key: { in: [...KEYS] } } });
  const get = (key: (typeof KEYS)[number]) => {
    const value = rows.find((r) => r.key === key)?.value;
    return typeof value === 'string' ? value : '';
  };
  const token = get('telegram.token');
  const chatId = get('telegram.chatId');
  if (!token || !chatId) return null;
  return { token, chatId, chatName: get('telegram.chatName'), bot: get('telegram.bot') };
}

export async function getTelegramStatus(): Promise<TelegramStatus> {
  const config = await getConfig().catch(() => null);
  return {
    connected: Boolean(config),
    chatName: config?.chatName ?? '',
    bot: config?.bot ?? '',
  };
}

const chatLabel = (chat: RawChat): string =>
  chat.title ||
  [chat.first_name, chat.last_name].filter(Boolean).join(' ') ||
  chat.username ||
  String(chat.id);

function explain(res: ApiResult<unknown>): string {
  if (res.description === 'NETWORK')
    return 'Máy chủ chưa kết nối được tới Telegram. Vui lòng thử lại.';
  if (res.error_code === 401 || res.error_code === 404)
    return 'Mã bot không đúng. Hãy chép lại từ @BotFather.';
  if (res.error_code === 409)
    return 'Bot này đang dùng cho hệ thống khác. Hãy tạo bot mới cho Lotus.';
  if (res.error_code === 403 || res.error_code === 400)
    return 'Bot chưa gửi được vào nơi này. Hãy mở bot bấm Start, hoặc thêm bot vào nhóm.';
  return 'Telegram báo lỗi. Vui lòng thử lại.';
}

/** Tìm người/nhóm vừa nhắn cho bot để Admin chọn nơi nhận tin. */
export async function findTelegramChats(
  token: string,
): Promise<{ error: string } | { bot: string; chats: TelegramChat[] }> {
  const me = await callApi<{ username: string }>(token, 'getMe');
  if (!me.ok || !me.result) return { error: explain(me) };

  const updates = await callApi<Record<string, { chat?: RawChat } | number>[]>(token, 'getUpdates');
  if (!updates.ok) return { error: explain(updates) };

  const found = new Map<string, TelegramChat>();
  // Mới nhất lên trước.
  for (const update of [...(updates.result ?? [])].reverse()) {
    for (const part of Object.values(update)) {
      const chat = typeof part === 'object' ? part?.chat : undefined;
      if (!chat || found.has(String(chat.id))) continue;
      found.set(String(chat.id), {
        id: String(chat.id),
        name: chatLabel(chat),
        isGroup: chat.type !== 'private',
      });
    }
  }
  return { bot: me.result.username, chats: [...found.values()] };
}

/** Gửi thử một tin; gửi được mới lưu kết nối. */
export async function connectTelegram(
  token: string,
  chatId: string,
): Promise<{ error: string } | { status: TelegramStatus }> {
  const me = await callApi<{ username: string }>(token, 'getMe');
  if (!me.ok || !me.result) return { error: explain(me) };
  const sent = await callApi<{ chat: RawChat }>(token, 'sendMessage', {
    chat_id: chatId,
    text: '✅ Đã kết nối website Lotus Golf. Khách đặt lịch hoặc nhắn tin trên web sẽ được báo tại đây.',
  });
  if (!sent.ok || !sent.result) return { error: explain(sent) };

  const chatName = chatLabel(sent.result.chat);
  const bot = me.result.username;
  await updateSettings([
    { key: 'telegram.token', group: 'telegram', value: token },
    { key: 'telegram.chatId', group: 'telegram', value: chatId },
    { key: 'telegram.chatName', group: 'telegram', value: chatName },
    { key: 'telegram.bot', group: 'telegram', value: bot },
  ]);
  return { status: { connected: true, chatName, bot } };
}

export async function disconnectTelegram(): Promise<void> {
  await prisma.siteSetting.deleteMany({ where: { key: { in: [...KEYS] } } });
}

async function send(config: TelegramConfig, text: string): Promise<ApiResult<unknown>> {
  const message = { text: text.slice(0, 4000), link_preview_options: { is_disabled: true } };
  const res = await callApi(config.token, 'sendMessage', { chat_id: config.chatId, ...message });
  // Nhóm Telegram nâng cấp thành "supergroup" thì đổi mã nhóm → lưu mã mới và gửi lại.
  const movedTo = res.parameters?.migrate_to_chat_id;
  if (res.ok || !movedTo) return res;
  await updateSettings([{ key: 'telegram.chatId', group: 'telegram', value: String(movedTo) }]);
  return callApi(config.token, 'sendMessage', { chat_id: String(movedTo), ...message });
}

export async function sendTelegramTest(): Promise<{ error: string } | { ok: true }> {
  const config = await getConfig();
  if (!config) return { error: 'Chưa kết nối Telegram.' };
  const res = await send(config, '🔔 Tin thử từ website Lotus Golf.');
  return res.ok ? { ok: true } : { error: explain(res) };
}

/**
 * Báo nhân viên. Không bao giờ ném lỗi (yêu cầu của khách đã nằm trong Admin).
 * Trả về false nếu chưa kết nối hoặc gửi không được.
 */
export async function notifyTelegram(text: string): Promise<boolean> {
  try {
    const config = await getConfig();
    if (!config) return false;
    const res = await send(config, text);
    if (!res.ok) console.error('[telegram] Gửi tin thất bại:', res.error_code, res.description);
    return res.ok;
  } catch {
    console.error('[telegram] Không đọc được cấu hình.');
    return false;
  }
}
