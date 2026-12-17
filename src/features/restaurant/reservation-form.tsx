'use client';

import { CheckCircle2, Phone, Send } from 'lucide-react';
import { useState } from 'react';

import { Button } from '@/components/ui/button';
import { Field, Input, Label, QuantityStepper, Select, Textarea } from '@/components/ui/form-fields';
import { RESTAURANT_SERVICE_ID, TIME_SLOTS } from '@/data/catalog';
import { cn } from '@/lib/utils';

const OCCASIONS = ['Ăn uống thường ngày', 'Sinh nhật', 'Liên hoan công ty', 'Tiệc sau giải golf', 'Khác'];

function today(): string {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

/**
 * Đặt bàn trước — chỉ GIỮ CHỖ, không đặt món, không thanh toán.
 * Gửi về "Yêu cầu đặt lịch" trong Admin để nhân viên gọi xác nhận.
 */
export function ReservationForm({ hotline }: { hotline: string }) {
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [guests, setGuests] = useState(2);
  const [occasion, setOccasion] = useState(OCCASIONS[0]!);
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [note, setNote] = useState('');
  const [website, setWebsite] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [sending, setSending] = useState(false);
  const [done, setDone] = useState(false);

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    setError(null);
    if (!date || !time) return setError('Vui lòng chọn ngày và giờ.');
    if (fullName.trim().length < 2) return setError('Vui lòng nhập họ tên.');
    if (!/^(0|\+84)\d{9,10}$/.test(phone.replace(/[\s.-]/g, ''))) return setError('Số điện thoại không hợp lệ.');

    setSending(true);
    try {
      const res = await fetch('/api/booking-requests', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          serviceId: RESTAURANT_SERVICE_ID,
          date,
          time,
          people: guests,
          clubRental: false,
          fullName,
          phone,
          note: [`Dịp: ${occasion}`, note.trim()].filter(Boolean).join('. '),
          website,
        }),
      });
      const data = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) {
        setError(data.error ?? 'Chưa gửi được. Vui lòng thử lại hoặc gọi hotline.');
        return;
      }
      setDone(true);
    } catch {
      setError('Mất kết nối. Vui lòng thử lại hoặc gọi hotline.');
    } finally {
      setSending(false);
    }
  };

  if (done) {
    return (
      <div className="rounded-[var(--radius-xl)] bg-[var(--color-surface-raised)] p-8 text-center shadow-[var(--shadow-card)]">
        <CheckCircle2 className="mx-auto size-12 text-[var(--color-accent)]" aria-hidden />
        <h3 className="mt-4 text-2xl">Đã nhận yêu cầu đặt bàn</h3>
        <p className="mt-2 text-[var(--color-muted)]">
          Nhà hàng sẽ gọi số <strong className="text-[var(--color-foreground)]">{phone}</strong> để xác nhận bàn cho {guests} khách.
        </p>
        <Button variant="outline" className="mt-6" onClick={() => setDone(false)}>
          Đặt thêm bàn khác
        </Button>
      </div>
    );
  }

  return (
    <form
      onSubmit={submit}
      noValidate
      className="grid gap-4 rounded-[var(--radius-xl)] bg-[var(--color-surface-raised)] p-5 shadow-[var(--shadow-card)] sm:grid-cols-2 md:p-7"
    >
      <Field label="Ngày" htmlFor="rs-date" required>
        <Input id="rs-date" type="date" min={today()} value={date} onChange={(e) => setDate(e.target.value)} />
      </Field>
      <Field label="Giờ" htmlFor="rs-time" required>
        <Select id="rs-time" value={time} onChange={(e) => setTime(e.target.value)}>
          <option value="">Chọn giờ</option>
          {TIME_SLOTS.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </Select>
      </Field>
      <div className="flex flex-col gap-1.5">
        <Label>Số khách</Label>
        <div className="flex h-11 items-center">
          <QuantityStepper value={guests} onChange={setGuests} min={1} max={30} label="số khách" />
        </div>
      </div>
      <Field label="Dịp" htmlFor="rs-occasion">
        <Select id="rs-occasion" value={occasion} onChange={(e) => setOccasion(e.target.value)}>
          {OCCASIONS.map((o) => (
            <option key={o}>{o}</option>
          ))}
        </Select>
      </Field>
      <Field label="Họ và tên" htmlFor="rs-name" required>
        <Input id="rs-name" autoComplete="name" value={fullName} onChange={(e) => setFullName(e.target.value)} />
      </Field>
      <Field label="Số điện thoại" htmlFor="rs-phone" required>
        <Input id="rs-phone" type="tel" inputMode="tel" autoComplete="tel" value={phone} onChange={(e) => setPhone(e.target.value)} />
      </Field>
      <Field label="Yêu cầu thêm" htmlFor="rs-note" className="sm:col-span-2">
        <Textarea
          id="rs-note"
          rows={3}
          placeholder="Ví dụ: bàn gần cửa sổ, cần bánh sinh nhật, có trẻ nhỏ…"
          value={note}
          onChange={(e) => setNote(e.target.value)}
        />
      </Field>
      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        value={website}
        onChange={(e) => setWebsite(e.target.value)}
        className="hidden"
        aria-hidden
      />

      {error ? (
        <p role="alert" className="rounded-[var(--radius-md)] bg-[var(--color-danger)]/10 p-3 text-sm text-[var(--color-danger)] sm:col-span-2">
          {error}
        </p>
      ) : null}

      <div className={cn('flex flex-wrap items-center gap-4 sm:col-span-2')}>
        <Button type="submit" variant="accent" size="lg" loading={sending}>
          <Send aria-hidden />
          Gửi yêu cầu đặt bàn
        </Button>
        <a href={`tel:${hotline.replace(/\s/g, '')}`} className="flex items-center gap-2 text-sm text-[var(--color-muted)] hover:text-[var(--color-accent)]">
          <Phone className="size-4" aria-hidden />
          Hoặc gọi {hotline}
        </a>
      </div>
      <p className="text-xs text-[var(--color-muted)] sm:col-span-2">
        Đây là yêu cầu giữ chỗ — bạn gọi món tại nhà hàng. Nhân viên sẽ gọi xác nhận trước giờ hẹn.
      </p>
    </form>
  );
}
