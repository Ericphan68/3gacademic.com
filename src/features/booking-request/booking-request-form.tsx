'use client';

import { CalendarCheck, CheckCircle2, Phone } from 'lucide-react';
import Link from 'next/link';
import { useMemo, useState } from 'react';

import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Checkbox, Field, Input, Label, QuantityStepper, Select, Textarea } from '@/components/ui/form-fields';
import {
  estimatePrice,
  priceText,
  RESTAURANT_SERVICE_ID,
  TIME_SLOTS,
  visibleServices,
  type Catalog,
} from '@/data/catalog';
import { cn } from '@/lib/utils';

/** Hôm nay theo giờ máy khách, dạng YYYY-MM-DD. */
function today(): string {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

const money = (n: number) => `${new Intl.NumberFormat('vi-VN').format(n)}đ`;

export function BookingRequestForm({
  catalog,
  initialServiceId,
  hotline,
}: {
  catalog: Catalog;
  initialServiceId?: string;
  hotline: string;
}) {
  const play = visibleServices(catalog, 'play');
  const lessons = visibleServices(catalog, 'lesson');
  const allIds = [...play, ...lessons].map((s) => s.id).concat(RESTAURANT_SERVICE_ID);
  const firstId = play[0]?.id ?? lessons[0]?.id ?? RESTAURANT_SERVICE_ID;

  const [serviceId, setServiceId] = useState(
    initialServiceId && allIds.includes(initialServiceId) ? initialServiceId : firstId,
  );
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [people, setPeople] = useState(1);
  const [clubRental, setClubRental] = useState(false);
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [note, setNote] = useState('');
  const [website, setWebsite] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [sending, setSending] = useState(false);
  const [done, setDone] = useState<{ total: number | null } | null>(null);

  const isRestaurant = serviceId === RESTAURANT_SERVICE_ID;
  const service = catalog.services.find((s) => s.id === serviceId);
  const canRentClubs = !isRestaurant && catalog.clubRental.visible;
  const estimate = useMemo(
    () => estimatePrice(catalog, { serviceId, people, clubRental: canRentClubs && clubRental }),
    [catalog, serviceId, people, clubRental, canRentClubs],
  );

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
          serviceId,
          date,
          time,
          people,
          clubRental: canRentClubs && clubRental,
          fullName,
          phone,
          note,
          website,
        }),
      });
      const data = (await res.json().catch(() => ({}))) as { error?: string; total?: number | null };
      if (!res.ok) {
        setError(data.error ?? 'Chưa gửi được yêu cầu. Vui lòng thử lại.');
        return;
      }
      setDone({ total: data.total ?? null });
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch {
      setError('Mất kết nối. Vui lòng thử lại hoặc gọi hotline.');
    } finally {
      setSending(false);
    }
  };

  if (done) {
    return (
      <Card className="mx-auto max-w-xl p-8 text-center md:p-10">
        <CheckCircle2 className="mx-auto size-14 text-[var(--color-accent)]" aria-hidden />
        <h2 className="mt-5 text-2xl md:text-3xl">Đã nhận yêu cầu của bạn</h2>
        <p className="mt-3 text-[var(--color-muted)]">
          Lotus Golf sẽ gọi số <strong className="text-[var(--color-foreground)]">{phone}</strong> để xác nhận lịch.
          Bạn thanh toán tại quầy khi đến.
        </p>
        {done.total ? (
          <p className="mt-4 text-lg">
            Tạm tính: <strong>{money(done.total)}</strong>
          </p>
        ) : null}
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button asChild variant="accent">
            <Link href="/">Về trang chủ</Link>
          </Button>
          <Button asChild variant="outline">
            <a href={`tel:${hotline.replace(/\s/g, '')}`}>
              <Phone aria-hidden />
              Gọi {hotline}
            </a>
          </Button>
        </div>
      </Card>
    );
  }

  return (
    <form onSubmit={submit} className="grid gap-8 lg:grid-cols-[1fr_22rem]" noValidate>
      <div className="space-y-8">
        {/* Bước 1 — Dịch vụ */}
        <Card className="p-5 md:p-7">
          <h2 className="text-xl">1. Chọn dịch vụ</h2>
          <div className="mt-5 space-y-5">
            {[
              { title: 'Chơi golf', items: play },
              { title: 'Học golf', items: lessons },
            ].map((group) =>
              group.items.length ? (
                <fieldset key={group.title}>
                  <legend className="mb-2 text-xs font-semibold tracking-widest text-[var(--color-muted)] uppercase">
                    {group.title}
                  </legend>
                  <div className="grid gap-2 sm:grid-cols-2">
                    {group.items.map((s) => (
                      <ServiceOption
                        key={s.id}
                        checked={serviceId === s.id}
                        onSelect={() => setServiceId(s.id)}
                        title={s.name}
                        meta={s.price ? `${priceText(s.price)} / ${s.unit}` : 'Liên hệ báo giá'}
                      />
                    ))}
                  </div>
                </fieldset>
              ) : null,
            )}
            <fieldset>
              <legend className="mb-2 text-xs font-semibold tracking-widest text-[var(--color-muted)] uppercase">
                Nhà hàng
              </legend>
              <div className="grid gap-2 sm:grid-cols-2">
                <ServiceOption
                  checked={isRestaurant}
                  onSelect={() => setServiceId(RESTAURANT_SERVICE_ID)}
                  title="Đặt bàn / đặt tiệc"
                  meta="Thanh toán theo món gọi"
                />
              </div>
            </fieldset>

            {canRentClubs ? (
              <label className="flex cursor-pointer items-start gap-3 rounded-[var(--radius-md)] border border-[var(--color-border)] p-4">
                <Checkbox
                  checked={clubRental}
                  onCheckedChange={(v) => setClubRental(v === true)}
                  aria-label="Thuê gậy"
                />
                <span>
                  <span className="block text-sm font-medium">
                    Thuê gậy · {priceText(catalog.clubRental.price)} / {catalog.clubRental.unit}
                  </span>
                  <span className="mt-0.5 block text-xs text-[var(--color-muted)]">
                    {catalog.clubRental.description}
                  </span>
                </span>
              </label>
            ) : null}
          </div>
        </Card>

        {/* Bước 2 — Thời gian */}
        <Card className="p-5 md:p-7">
          <h2 className="text-xl">2. Ngày, giờ và số người</h2>
          <div className="mt-5 grid gap-4 sm:grid-cols-3">
            <Field label="Ngày" htmlFor="bk-date" required>
              <Input id="bk-date" type="date" min={today()} value={date} onChange={(e) => setDate(e.target.value)} />
            </Field>
            <Field label="Giờ" htmlFor="bk-time" required>
              <Select id="bk-time" value={time} onChange={(e) => setTime(e.target.value)}>
                <option value="">Chọn giờ</option>
                {TIME_SLOTS.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </Select>
            </Field>
            <div className="flex flex-col gap-1.5">
              <Label>Số người</Label>
              <div className="flex h-11 items-center">
                <QuantityStepper value={people} onChange={setPeople} min={1} max={30} label="số người" />
              </div>
            </div>
          </div>
        </Card>

        {/* Bước 3 — Liên hệ */}
        <Card className="p-5 md:p-7">
          <h2 className="text-xl">3. Thông tin liên hệ</h2>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <Field label="Họ và tên" htmlFor="bk-name" required>
              <Input id="bk-name" autoComplete="name" value={fullName} onChange={(e) => setFullName(e.target.value)} />
            </Field>
            <Field label="Số điện thoại" htmlFor="bk-phone" required helper="Lotus sẽ gọi số này để xác nhận.">
              <Input
                id="bk-phone"
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
              />
            </Field>
            <Field label="Ghi chú" htmlFor="bk-note" className="sm:col-span-2">
              <Textarea
                id="bk-note"
                rows={3}
                placeholder={isRestaurant ? 'Ví dụ: tiệc sinh nhật 10 người, cần bàn ngoài trời…' : 'Ví dụ: lần đầu chơi golf, tay trái…'}
                value={note}
                onChange={(e) => setNote(e.target.value)}
              />
            </Field>
            {/* Bẫy bot — ẩn với người dùng */}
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
          </div>
        </Card>
      </div>

      {/* Tóm tắt + gửi */}
      <aside className="lg:sticky lg:top-24 lg:self-start">
        <Card className="p-5 md:p-6">
          <p className="text-xs font-semibold tracking-widest text-[var(--color-muted)] uppercase">Tạm tính</p>
          <p className="mt-2 font-medium">{isRestaurant ? 'Đặt bàn nhà hàng' : service?.name}</p>
          {estimate.total !== null ? (
            <>
              <ul className="mt-4 space-y-2 text-sm">
                {estimate.lines.map((line) => (
                  <li key={line.label} className="flex justify-between gap-3">
                    <span className="text-[var(--color-muted)]">{line.label}</span>
                    <span className="tabular-nums">{money(line.amount)}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-4 flex items-baseline justify-between border-t border-[var(--color-border)] pt-4">
                <span className="text-sm">Tổng</span>
                <span className="text-2xl font-semibold tabular-nums text-[var(--color-accent)]">
                  {money(estimate.total)}
                </span>
              </div>
            </>
          ) : (
            <p className="mt-4 text-sm text-[var(--color-muted)]">
              {isRestaurant ? 'Thanh toán theo món gọi tại nhà hàng.' : 'Lotus sẽ tư vấn và báo giá khi gọi xác nhận.'}
            </p>
          )}
          <p className="mt-4 text-xs text-[var(--color-muted)]">
            Không cần tài khoản, không thanh toán online. Bạn trả tiền tại quầy.
          </p>

          {error ? (
            <p role="alert" className="mt-4 rounded-[var(--radius-md)] bg-[var(--color-danger)]/10 p-3 text-sm text-[var(--color-danger)]">
              {error}
            </p>
          ) : null}

          <Button type="submit" variant="accent" size="lg" block className="mt-5" loading={sending}>
            <CalendarCheck aria-hidden />
            Gửi yêu cầu đặt lịch
          </Button>
          <a
            href={`tel:${hotline.replace(/\s/g, '')}`}
            className="mt-3 flex items-center justify-center gap-2 text-sm text-[var(--color-muted)] hover:text-[var(--color-accent)]"
          >
            <Phone className="size-4" aria-hidden />
            Hoặc gọi {hotline}
          </a>
        </Card>
      </aside>
    </form>
  );
}

function ServiceOption({
  checked,
  onSelect,
  title,
  meta,
}: {
  checked: boolean;
  onSelect: () => void;
  title: string;
  meta: string;
}) {
  return (
    <button
      type="button"
      role="radio"
      aria-checked={checked}
      onClick={onSelect}
      className={cn(
        'cursor-pointer rounded-[var(--radius-md)] border p-4 text-left transition-colors',
        checked
          ? 'border-[var(--color-accent)] bg-[var(--color-golf-50)] ring-1 ring-[var(--color-accent)]'
          : 'border-[var(--color-border)] hover:border-[var(--color-border-strong)]',
      )}
    >
      <span className="block text-sm font-medium">{title}</span>
      <span className="mt-1 block text-xs text-[var(--color-muted)]">{meta}</span>
    </button>
  );
}
