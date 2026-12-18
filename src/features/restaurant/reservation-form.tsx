'use client';

import { CheckCircle2, Phone, Send } from 'lucide-react';
import { useState } from 'react';

import { Button } from '@/components/ui/button';
import {
  Field,
  Input,
  Label,
  QuantityStepper,
  Select,
  Textarea,
} from '@/components/ui/form-fields';
import { RESTAURANT_SERVICE_ID, TIME_SLOTS } from '@/data/catalog';
import type { SiteLang } from '@/lib/i18n/site';
import { cn } from '@/lib/utils';
import { isValidPhone } from '@/lib/phone';

/** Giá trị gửi về Admin — luôn bằng tiếng Việt để nhân viên đọc. */
const OCCASIONS = [
  'Ăn uống thường ngày',
  'Sinh nhật',
  'Liên hoan công ty',
  'Tiệc sau giải golf',
  'Khác',
];

const T = {
  vi: {
    occasions: OCCASIONS,
    errDateTime: 'Vui lòng chọn ngày và giờ.',
    errName: 'Vui lòng nhập họ tên.',
    errPhone: 'Số điện thoại không hợp lệ.',
    errSend: 'Chưa gửi được. Vui lòng thử lại hoặc gọi hotline.',
    errNetwork: 'Mất kết nối. Vui lòng thử lại hoặc gọi hotline.',
    doneTitle: 'Đã nhận yêu cầu đặt bàn',
    doneBefore: 'Nhà hàng sẽ gọi số ',
    doneAfter: (guests: number) => ` để xác nhận bàn cho ${guests} khách.`,
    bookAnother: 'Đặt thêm bàn khác',
    date: 'Ngày',
    time: 'Giờ',
    chooseTime: 'Chọn giờ',
    guests: 'Số khách',
    guestsAria: 'số khách',
    occasion: 'Dịp',
    fullName: 'Họ và tên',
    phone: 'Số điện thoại',
    note: 'Yêu cầu thêm',
    notePlaceholder: 'Ví dụ: bàn gần cửa sổ, cần bánh sinh nhật, có trẻ nhỏ…',
    submit: 'Gửi yêu cầu đặt bàn',
    orCall: (hotline: string) => `Hoặc gọi ${hotline}`,
    disclaimer:
      'Đây là yêu cầu giữ chỗ — bạn gọi món tại nhà hàng. Nhân viên sẽ gọi xác nhận trước giờ hẹn.',
  },
  en: {
    occasions: ['Casual dining', 'Birthday', 'Company party', 'Post-tournament dinner', 'Other'],
    errDateTime: 'Please choose a date and time.',
    errName: 'Please enter your full name.',
    errPhone:
      'Please enter a valid phone number (Vietnamese, or international with country code, e.g. +82…).',
    errSend: "We couldn't send your request. Please try again or call our hotline.",
    errNetwork: 'Connection lost. Please try again or call our hotline.',
    doneTitle: 'Reservation request received',
    doneBefore: 'The restaurant will call ',
    doneAfter: (guests: number) =>
      ` to confirm your table for ${guests} ${guests === 1 ? 'guest' : 'guests'}.`,
    bookAnother: 'Reserve another table',
    date: 'Date',
    time: 'Time',
    chooseTime: 'Choose a time',
    guests: 'Guests',
    guestsAria: 'guests',
    occasion: 'Occasion',
    fullName: 'Full name',
    phone: 'Phone number',
    note: 'Special requests',
    notePlaceholder: 'E.g. a table by the window, a birthday cake, coming with young children…',
    submit: 'Send reservation request',
    orCall: (hotline: string) => `Or call ${hotline}`,
    disclaimer:
      'This is a table reservation request — you order at the restaurant. Our staff will call to confirm before your booking time.',
  },
  ko: {
    occasions: ['일반 식사', '생일', '회사 회식', '골프 대회 후 연회', '기타'],
    errDateTime: '날짜와 시간을 선택해 주세요.',
    errName: '성함을 입력해 주세요.',
    errPhone: '올바른 전화번호를 입력해 주세요 (베트남 번호 또는 국가번호 포함, 예: +82…).',
    errSend: '요청을 보내지 못했습니다. 다시 시도하시거나 핫라인으로 전화해 주세요.',
    errNetwork: '연결이 끊어졌습니다. 다시 시도하시거나 핫라인으로 전화해 주세요.',
    doneTitle: '테이블 예약 요청이 접수되었습니다',
    doneBefore: '레스토랑에서 ',
    doneAfter: (guests: number) => ` 번호로 전화드려 ${guests}명 테이블 예약을 확정해 드립니다.`,
    bookAnother: '다른 테이블 예약하기',
    date: '날짜',
    time: '시간',
    chooseTime: '시간 선택',
    guests: '인원',
    guestsAria: '인원',
    occasion: '방문 목적',
    fullName: '성함',
    phone: '전화번호',
    note: '추가 요청사항',
    notePlaceholder: '예: 창가 자리, 생일 케이크 준비, 어린이 동반…',
    submit: '테이블 예약 요청 보내기',
    orCall: (hotline: string) => `또는 전화 문의 ${hotline}`,
    disclaimer:
      '자리를 미리 잡아 두는 예약 요청이며, 주문은 레스토랑에서 하시면 됩니다. 예약 시간 전에 직원이 전화로 확정해 드립니다.',
  },
} satisfies Record<SiteLang, unknown>;

function today(): string {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

/**
 * Đặt bàn trước — chỉ GIỮ CHỖ, không đặt món, không thanh toán.
 * Gửi về "Yêu cầu đặt lịch" trong Admin để nhân viên gọi xác nhận.
 * Giao diện theo `lang`, nhưng dữ liệu gửi đi (dịp, ghi chú "Dịp: …") luôn bằng tiếng Việt.
 */
export function ReservationForm({ hotline, lang = 'vi' }: { hotline: string; lang?: SiteLang }) {
  const t = T[lang];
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
    if (!date || !time) return setError(t.errDateTime);
    if (fullName.trim().length < 2) return setError(t.errName);
    if (!isValidPhone(phone)) return setError(t.errPhone);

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
        setError(data.error ?? t.errSend);
        return;
      }
      setDone(true);
    } catch {
      setError(t.errNetwork);
    } finally {
      setSending(false);
    }
  };

  if (done) {
    return (
      <div className="rounded-[var(--radius-xl)] bg-[var(--color-surface-raised)] p-8 text-center shadow-[var(--shadow-card)]">
        <CheckCircle2 className="mx-auto size-12 text-[var(--color-accent)]" aria-hidden />
        <h3 className="mt-4 text-2xl">{t.doneTitle}</h3>
        <p className="mt-2 text-[var(--color-muted)]">
          {t.doneBefore}
          <strong className="text-[var(--color-foreground)]">{phone}</strong>
          {t.doneAfter(guests)}
        </p>
        <Button variant="outline" className="mt-6" onClick={() => setDone(false)}>
          {t.bookAnother}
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
      <Field label={t.date} htmlFor="rs-date" required>
        <Input
          id="rs-date"
          type="date"
          min={today()}
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />
      </Field>
      <Field label={t.time} htmlFor="rs-time" required>
        <Select id="rs-time" value={time} onChange={(e) => setTime(e.target.value)}>
          <option value="">{t.chooseTime}</option>
          {TIME_SLOTS.map((slot) => (
            <option key={slot} value={slot}>
              {slot}
            </option>
          ))}
        </Select>
      </Field>
      <div className="flex flex-col gap-1.5">
        <Label>{t.guests}</Label>
        <div className="flex h-11 items-center">
          <QuantityStepper
            value={guests}
            onChange={setGuests}
            min={1}
            max={30}
            label={t.guestsAria}
            decreaseLabel={{ vi: 'Giảm', en: 'Decrease', ko: '줄이기' }[lang]}
            increaseLabel={{ vi: 'Tăng', en: 'Increase', ko: '늘리기' }[lang]}
          />
        </div>
      </div>
      <Field label={t.occasion} htmlFor="rs-occasion">
        <Select id="rs-occasion" value={occasion} onChange={(e) => setOccasion(e.target.value)}>
          {OCCASIONS.map((o, i) => (
            <option key={o} value={o}>
              {t.occasions[i]}
            </option>
          ))}
        </Select>
      </Field>
      <Field label={t.fullName} htmlFor="rs-name" required>
        <Input
          id="rs-name"
          autoComplete="name"
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
        />
      </Field>
      <Field label={t.phone} htmlFor="rs-phone" required>
        <Input
          id="rs-phone"
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
        />
      </Field>
      <Field label={t.note} htmlFor="rs-note" className="sm:col-span-2">
        <Textarea
          id="rs-note"
          rows={3}
          placeholder={t.notePlaceholder}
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
        <p
          role="alert"
          className="rounded-[var(--radius-md)] bg-[var(--color-danger)]/10 p-3 text-sm text-[var(--color-danger)] sm:col-span-2"
        >
          {error}
        </p>
      ) : null}

      <div className={cn('flex flex-wrap items-center gap-4 sm:col-span-2')}>
        <Button type="submit" variant="accent" size="lg" loading={sending}>
          <Send aria-hidden />
          {t.submit}
        </Button>
        <a
          href={`tel:${hotline.replace(/\s/g, '')}`}
          className="flex items-center gap-2 text-sm text-[var(--color-muted)] hover:text-[var(--color-accent)]"
        >
          <Phone className="size-4" aria-hidden />
          {t.orCall(hotline)}
        </a>
      </div>
      <p className="text-xs text-[var(--color-muted)] sm:col-span-2">{t.disclaimer}</p>
    </form>
  );
}
