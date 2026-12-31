'use client';

import { CalendarCheck, Download, MessageCircle, Utensils } from 'lucide-react';
import { useState } from 'react';

import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Field, Input } from '@/components/ui/form-fields';

type Kind = 'golf' | 'restaurant' | 'contact';

const SETS: { kind: Kind; title: string; description: string; icon: typeof Download }[] = [
  {
    kind: 'golf',
    title: 'Đơn Golf',
    description:
      'Dịch vụ, ngày giờ chơi, số người, thuê gậy, tạm tính, khách, điện thoại, trạng thái.',
    icon: CalendarCheck,
  },
  {
    kind: 'restaurant',
    title: 'Đơn Nhà Hàng',
    description: 'Ngày giờ đến, số khách, tên khách, điện thoại, ghi chú, trạng thái.',
    icon: Utensils,
  },
  {
    kind: 'contact',
    title: 'Liên hệ',
    description: 'Tên khách, điện thoại, email, nội dung tin nhắn, đã xử lý hay chưa.',
    icon: MessageCircle,
  },
];

/** Ngày theo giờ Việt Nam, dạng YYYY-MM-DD. */
const vnToday = () => new Date(Date.now() + 7 * 3600_000).toISOString().slice(0, 10);

const PRESETS: { label: string; range: () => [string, string] }[] = [
  { label: 'Tất cả', range: () => ['', ''] },
  { label: 'Tháng này', range: () => [`${vnToday().slice(0, 8)}01`, vnToday()] },
  {
    label: '30 ngày qua',
    range: () => [
      new Date(Date.now() + 7 * 3600_000 - 29 * 86400_000).toISOString().slice(0, 10),
      vnToday(),
    ],
  },
];

export function DataExport() {
  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');

  const href = (kind: Kind) => {
    const q = new URLSearchParams({ kind });
    if (from) q.set('from', from);
    if (to) q.set('to', to);
    return `/api/admin/export?${q}`;
  };

  return (
    <div className="space-y-6">
      <Card className="p-5 md:p-6">
        <h2 className="text-lg font-medium">Khoảng thời gian</h2>
        <p className="mt-1 text-sm text-[var(--color-muted)]">
          Theo ngày khách gửi trên web. Bỏ trống là tải tất cả.
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          {PRESETS.map((p) => {
            const [f, t] = p.range();
            const active = f === from && t === to;
            return (
              <Button
                key={p.label}
                type="button"
                size="sm"
                variant={active ? 'accent' : 'outline'}
                onClick={() => {
                  setFrom(f);
                  setTo(t);
                }}
              >
                {p.label}
              </Button>
            );
          })}
        </div>
        <div className="mt-4 grid max-w-md gap-4 sm:grid-cols-2">
          <Field label="Từ ngày" htmlFor="export-from">
            <Input
              id="export-from"
              type="date"
              value={from}
              max={to || undefined}
              onChange={(e) => setFrom(e.target.value)}
            />
          </Field>
          <Field label="Đến ngày" htmlFor="export-to">
            <Input
              id="export-to"
              type="date"
              value={to}
              min={from || undefined}
              onChange={(e) => setTo(e.target.value)}
            />
          </Field>
        </div>
      </Card>

      <div className="grid gap-4 md:grid-cols-3">
        {SETS.map(({ kind, title, description, icon: Icon }) => (
          <Card key={kind} className="flex flex-col p-5 md:p-6">
            <Icon className="size-6 text-[var(--color-accent)]" aria-hidden />
            <h3 className="mt-3 text-lg font-medium">{title}</h3>
            <p className="mt-1 flex-1 text-sm text-[var(--color-muted)]">{description}</p>
            <Button asChild variant="accent" className="mt-5 self-start">
              <a href={href(kind)} download>
                <Download aria-hidden />
                Tải file Excel
              </a>
            </Button>
          </Card>
        ))}
      </div>
    </div>
  );
}
