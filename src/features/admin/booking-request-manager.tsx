'use client';

import { CalendarCheck, Mail, Phone } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { toast } from 'sonner';

import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/disclosure';
import { Select } from '@/components/ui/form-fields';
import { EmptyState } from '@/components/ui/states';

type Status = 'new' | 'called' | 'confirmed' | 'cancelled';

export interface BookingRequestItem {
  id: string;
  serviceName: string;
  date: string;
  time: string;
  people: number;
  clubRental: boolean;
  total: number | null;
  fullName: string;
  phone: string;
  email: string;
  address: string;
  note: string;
  status: Status;
  createdAt: string;
}

const STATUS_META: Record<
  Status,
  { label: string; variant: 'warning' | 'accent' | 'success' | 'danger' }
> = {
  new: { label: 'Mới', variant: 'warning' },
  called: { label: 'Đã gọi', variant: 'accent' },
  confirmed: { label: 'Đã xác nhận', variant: 'success' },
  cancelled: { label: 'Huỷ', variant: 'danger' },
};

const TABS: { value: Status | 'all'; label: string }[] = [
  { value: 'new', label: 'Mới' },
  { value: 'called', label: 'Đã gọi' },
  { value: 'confirmed', label: 'Đã xác nhận' },
  { value: 'cancelled', label: 'Huỷ' },
  { value: 'all', label: 'Tất cả' },
];

const money = (n: number) => `${new Intl.NumberFormat('vi-VN').format(n)}đ`;
const viDate = (iso: string) => (iso ? iso.split('-').reverse().join('/') : '—');

export function BookingRequestManager({ requests }: { requests: BookingRequestItem[] }) {
  const router = useRouter();
  const [busy, setBusy] = useState<string | null>(null);

  const update = async (id: string, status: Status) => {
    setBusy(id);
    const res = await fetch('/api/admin/booking-requests', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id, status }),
    });
    setBusy(null);
    if (!res.ok) {
      const data = (await res.json().catch(() => ({}))) as { error?: string };
      toast.error(data.error ?? 'Cập nhật chưa thành công');
      return;
    }
    toast.success(`Đã chuyển sang "${STATUS_META[status].label}"`);
    router.refresh();
  };

  return (
    <Tabs defaultValue="new">
      <TabsList className="self-start">
        {TABS.map((t) => (
          <TabsTrigger key={t.value} value={t.value}>
            {t.label} (
            {t.value === 'all'
              ? requests.length
              : requests.filter((r) => r.status === t.value).length}
            )
          </TabsTrigger>
        ))}
      </TabsList>

      {TABS.map((t) => {
        const rows = t.value === 'all' ? requests : requests.filter((r) => r.status === t.value);
        return (
          <TabsContent key={t.value} value={t.value}>
            {rows.length === 0 ? (
              <EmptyState
                title="Không có yêu cầu nào"
                description="Yêu cầu khách gửi từ trang Đặt lịch sẽ hiện ở đây."
                icon={CalendarCheck}
              />
            ) : (
              <ul className="space-y-3">
                {rows.map((r) => (
                  <li
                    key={r.id}
                    className="grid gap-4 rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface-raised)] p-4 md:grid-cols-[1fr_auto]"
                  >
                    <div className="min-w-0">
                      <div className="mb-1 flex flex-wrap items-center gap-2">
                        <Badge variant={STATUS_META[r.status].variant} size="sm">
                          {STATUS_META[r.status].label}
                        </Badge>
                        <span className="text-xs text-[var(--color-muted)]">
                          Gửi lúc {new Date(r.createdAt).toLocaleString('vi-VN')}
                        </span>
                      </div>
                      <p className="font-medium">
                        {r.serviceName} · {r.people} người{r.clubRental ? ' · thuê gậy' : ''}
                      </p>
                      <p className="mt-0.5 text-sm">
                        <strong>
                          {viDate(r.date)} lúc {r.time || '—'}
                        </strong>
                        {r.total ? (
                          <span className="text-[var(--color-muted)]">
                            {' '}
                            · Tạm tính {money(r.total)}
                          </span>
                        ) : null}
                      </p>
                      <p className="mt-1 text-sm">
                        {r.fullName} ·{' '}
                        <a
                          href={`tel:${r.phone}`}
                          className="inline-flex items-center gap-1 font-medium text-[var(--color-accent)] hover:underline"
                        >
                          <Phone className="size-3.5" aria-hidden />
                          {r.phone}
                        </a>
                        {r.email ? (
                          <>
                            {' · '}
                            <a
                              href={`mailto:${r.email}`}
                              className="inline-flex items-center gap-1 font-medium text-[var(--color-accent)] hover:underline"
                            >
                              <Mail className="size-3.5" aria-hidden />
                              {r.email}
                            </a>
                          </>
                        ) : null}
                      </p>
                      {r.address ? (
                        <p className="mt-1 text-sm text-[var(--color-muted)]">
                          Địa chỉ: {r.address}
                        </p>
                      ) : null}
                      {r.note ? (
                        <p className="mt-1 text-sm text-[var(--color-muted)]">Ghi chú: {r.note}</p>
                      ) : null}
                    </div>
                    <div className="w-full md:w-44">
                      <Select
                        aria-label="Trạng thái"
                        value={r.status}
                        disabled={busy === r.id}
                        onChange={(e) => update(r.id, e.target.value as Status)}
                      >
                        {(Object.keys(STATUS_META) as Status[]).map((s) => (
                          <option key={s} value={s}>
                            {STATUS_META[s].label}
                          </option>
                        ))}
                      </Select>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </TabsContent>
        );
      })}
    </Tabs>
  );
}
