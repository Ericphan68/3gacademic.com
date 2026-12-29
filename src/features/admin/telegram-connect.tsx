'use client';

import { BellRing, Send, Unplug, Users } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { toast } from 'sonner';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Field, Input } from '@/components/ui/form-fields';
import type { TelegramChat, TelegramStatus } from '@/server/services/telegramService';

type Busy = 'find' | 'connect' | 'test' | 'disconnect' | null;

/** Kết nối Telegram: dán mã bot → tìm nơi nhận → chọn. Mã bot không bao giờ được gửi ngược về đây. */
export function TelegramConnect({ initial }: { initial: TelegramStatus }) {
  const router = useRouter();
  const [status, setStatus] = useState(initial);
  const [token, setToken] = useState('');
  const [found, setFound] = useState<{ bot: string; chats: TelegramChat[] } | null>(null);
  const [busy, setBusy] = useState<Busy>(null);

  async function call<T>(
    action: Exclude<Busy, null>,
    body: Record<string, string> = {},
  ): Promise<T | null> {
    setBusy(action);
    const res = await fetch('/api/admin/telegram', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ action, ...body }),
    }).catch(() => null);
    const data = (await res?.json().catch(() => null)) as (T & { error?: string }) | null;
    setBusy(null);
    if (!res?.ok || !data) {
      toast.error('Chưa thực hiện được', { description: data?.error ?? 'Vui lòng thử lại.' });
      return null;
    }
    return data;
  }

  const find = async () => {
    const data = await call<{ bot: string; chats: TelegramChat[] }>('find', {
      token: token.trim(),
    });
    if (data) setFound(data);
  };

  const connect = async (chat: TelegramChat) => {
    const data = await call<{ status: TelegramStatus }>('connect', {
      token: token.trim(),
      chatId: chat.id,
    });
    if (!data) return;
    setStatus(data.status);
    setToken('');
    setFound(null);
    toast.success('Đã kết nối', { description: 'Kiểm tra Telegram, bạn sẽ thấy tin xác nhận.' });
    router.refresh();
  };

  const test = async () => {
    if (await call('test')) toast.success('Đã gửi tin thử');
  };

  const disconnect = async () => {
    if (!window.confirm('Ngắt kết nối? Khách mới sẽ không còn báo qua Telegram.')) return;
    if (!(await call('disconnect'))) return;
    setStatus({ connected: false, chatName: '', bot: '' });
    toast.success('Đã ngắt kết nối');
    router.refresh();
  };

  return (
    <section
      id="telegram"
      className="mb-10 max-w-2xl scroll-mt-24 rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface-raised)] p-5"
    >
      <div className="mb-1 flex flex-wrap items-center gap-3">
        <h2 className="flex items-center gap-2 text-lg">
          <BellRing className="size-5 text-[var(--color-accent)]" aria-hidden />
          Báo khách mới qua Telegram
        </h2>
        <Badge variant={status.connected ? 'success' : 'warning'} size="sm">
          {status.connected ? 'Đang bật' : 'Chưa kết nối'}
        </Badge>
      </div>
      <p className="mb-4 text-sm text-[var(--color-muted)]">
        Khách đặt lịch hoặc nhắn tin trên web là Telegram báo ngay, kèm tên, số điện thoại và nội
        dung.
      </p>

      {status.connected ? (
        <div className="space-y-4">
          <p className="text-sm">
            Đang gửi vào <strong>{status.chatName}</strong> qua bot @{status.bot}.
          </p>
          <div className="flex flex-wrap gap-3">
            <Button
              variant="accent"
              onClick={test}
              loading={busy === 'test'}
              disabled={busy !== null}
            >
              <Send aria-hidden />
              Gửi tin thử
            </Button>
            <Button
              variant="outline"
              onClick={disconnect}
              loading={busy === 'disconnect'}
              disabled={busy !== null}
            >
              <Unplug aria-hidden />
              Ngắt kết nối
            </Button>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          <ol className="list-decimal space-y-1.5 pl-5 text-sm">
            <li>
              Trong Telegram, mở{' '}
              <a
                href="https://t.me/BotFather"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-[var(--color-accent)] underline"
              >
                @BotFather
              </a>
              , gửi <code>/newbot</code>, đặt tên bot rồi chép dòng mã (token) nhận được.
            </li>
            <li>
              Mở bot vừa tạo và bấm <strong>Start</strong>. Muốn cả nhóm cùng nhận thì thêm bot vào
              nhóm.
            </li>
            <li>
              Dán mã vào ô dưới, bấm <strong>Tìm nơi nhận</strong> rồi chọn tên bạn hoặc nhóm.
            </li>
          </ol>
          <Field
            label="Mã bot (token)"
            htmlFor="tg-token"
            helper="Mã này như mật khẩu của bot, chỉ dán ở đây, đừng gửi cho ai."
          >
            <Input
              id="tg-token"
              type="password"
              autoComplete="off"
              value={token}
              onChange={(e) => {
                setToken(e.target.value);
                setFound(null);
              }}
              placeholder="123456789:AA..."
            />
          </Field>
          <Button
            variant="accent"
            onClick={find}
            loading={busy === 'find'}
            disabled={!token.trim() || busy !== null}
          >
            Tìm nơi nhận
          </Button>

          {found && found.chats.length === 0 ? (
            <p className="rounded-[var(--radius-md)] bg-[var(--color-muted-surface)] p-3 text-sm">
              Mã đúng (bot @{found.bot}) nhưng chưa ai nhắn cho bot. Mở{' '}
              <a
                href={`https://t.me/${found.bot}`}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-[var(--color-accent)] underline"
              >
                @{found.bot}
              </a>
              , bấm Start, rồi bấm Tìm nơi nhận lần nữa.
            </p>
          ) : null}
          {found && found.chats.length > 0 ? (
            <div className="space-y-2">
              <p className="text-sm">
                Chọn nơi nhận tin. Chỉ chọn người hoặc nhóm bạn biết, vì tin có số điện thoại khách.
              </p>
              {found.chats.map((chat) => (
                <button
                  key={chat.id}
                  type="button"
                  disabled={busy !== null}
                  onClick={() => connect(chat)}
                  className="flex w-full cursor-pointer items-center gap-3 rounded-[var(--radius-md)] border border-[var(--color-border)] p-3 text-left text-sm transition-colors hover:border-[var(--color-accent)] disabled:opacity-50"
                >
                  <Users className="size-4 shrink-0 text-[var(--color-accent)]" aria-hidden />
                  <span className="min-w-0 flex-1 truncate font-medium">{chat.name}</span>
                  <span className="text-xs text-[var(--color-muted)]">
                    {chat.isGroup ? 'Nhóm' : 'Cá nhân'}
                  </span>
                </button>
              ))}
            </div>
          ) : null}
        </div>
      )}
    </section>
  );
}
