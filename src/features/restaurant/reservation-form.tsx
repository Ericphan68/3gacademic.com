'use client';

import {
  CheckCircle2,
  Flag,
  GraduationCap,
  Moon,
  Phone,
  Send,
  Sun,
  Sunrise,
  UtensilsCrossed,
} from 'lucide-react';
import { useMemo, useState } from 'react';

import { Button } from '@/components/ui/button';
import {
  Field,
  Input,
  QuantityStepper,
  Select,
  Switch,
  Textarea,
} from '@/components/ui/form-fields';
import { RESTAURANT_SERVICE_ID, TIME_SLOTS } from '@/data/catalog';
import type { SiteLang } from '@/lib/i18n/site';
import { isValidEmail } from '@/lib/email';
import { isValidPhone } from '@/lib/phone';
import { cn } from '@/lib/utils';
import {
  availableSlots,
  isoDate,
  nextDays,
  nowVN,
  slotPeriod,
  type SlotPeriod,
} from '@/lib/vn-date';

/** Giá trị gửi về Admin — luôn bằng tiếng Việt để nhân viên đọc. */
const OCCASIONS = [
  'Ăn uống thường ngày',
  'Sinh nhật',
  'Liên hoan công ty',
  'Tiệc sau giải golf',
  'Khác',
];

const LOCALE: Record<SiteLang, string> = { vi: 'vi-VN', en: 'en-GB', ko: 'ko-KR' };

const T = {
  vi: {
    occasions: OCCASIONS,
    errDate: 'Vui lòng chọn ngày.',
    errTime: 'Vui lòng chọn giờ.',
    errName: 'Vui lòng nhập họ tên.',
    errPhone: 'Số điện thoại không hợp lệ.',
    errEmail: 'Vui lòng nhập email đúng định dạng, ví dụ ten@gmail.com.',
    errSend: 'Chưa gửi được. Vui lòng thử lại hoặc gọi hotline.',
    errNetwork: 'Mất kết nối. Vui lòng thử lại hoặc gọi hotline.',
    doneTitle: 'Đã nhận yêu cầu đặt bàn',
    doneBefore: 'Nhà hàng sẽ gọi số ',
    doneAfter: (guests: number) => ` để xác nhận bàn cho ${guests} khách.`,
    bookAnother: 'Đặt thêm bàn khác',
    chosen: 'Bạn chọn',
    date: 'Ngày',
    today: 'Hôm nay',
    tomorrow: 'Ngày mai',
    otherDay: 'Ngày khác',
    time: 'Giờ',
    morning: 'Sáng',
    afternoon: 'Chiều',
    evening: 'Tối',
    noSlots: 'Hôm nay đã hết giờ đặt. Vui lòng chọn ngày khác.',
    guests: 'Số khách',
    guestsAria: 'số khách',
    occasion: 'Dịp',
    fullName: 'Họ và tên',
    phone: 'Số điện thoại',
    email: 'Email',
    address: 'Địa chỉ (không bắt buộc)',
    note: 'Yêu cầu thêm (không bắt buộc)',
    notePlaceholder: 'Ví dụ: bàn gần hồ, cần bánh sinh nhật, có trẻ nhỏ…',
    submit: 'Gửi yêu cầu đặt bàn',
    orCall: (hotline: string) => `Hoặc gọi ${hotline}`,
    disclaimer:
      'Đây là yêu cầu giữ chỗ, chưa cần thanh toán. Nhân viên sẽ gọi xác nhận trước giờ hẹn.',
  },
  en: {
    occasions: ['Casual dining', 'Birthday', 'Company party', 'Post-tournament dinner', 'Other'],
    errDate: 'Please choose a date.',
    errTime: 'Please choose a time.',
    errName: 'Please enter your full name.',
    errPhone:
      'Please enter a valid phone number (Vietnamese, or international with country code, e.g. +82…).',
    errEmail: 'Please enter a valid email address, e.g. name@gmail.com.',
    errSend: "We couldn't send your request. Please try again or call our hotline.",
    errNetwork: 'Connection lost. Please try again or call our hotline.',
    doneTitle: 'Reservation request received',
    doneBefore: 'The restaurant will call ',
    doneAfter: (guests: number) =>
      ` to confirm your table for ${guests} ${guests === 1 ? 'guest' : 'guests'}.`,
    bookAnother: 'Reserve another table',
    chosen: 'Your choice',
    date: 'Date',
    today: 'Today',
    tomorrow: 'Tomorrow',
    otherDay: 'Other date',
    time: 'Time',
    morning: 'Morning',
    afternoon: 'Afternoon',
    evening: 'Evening',
    noSlots: 'No times left today. Please choose another date.',
    guests: 'Guests',
    guestsAria: 'guests',
    occasion: 'Occasion',
    fullName: 'Full name',
    phone: 'Phone number',
    email: 'Email',
    address: 'Address (optional)',
    note: 'Special requests (optional)',
    notePlaceholder: 'E.g. a table by the lake, a birthday cake, coming with young children…',
    submit: 'Send reservation request',
    orCall: (hotline: string) => `Or call ${hotline}`,
    disclaimer:
      'This is a reservation request, with nothing to pay now. Our staff will call to confirm before your booking time.',
  },
  ko: {
    occasions: ['일반 식사', '생일', '회사 회식', '골프 대회 후 연회', '기타'],
    errDate: '날짜를 선택해 주세요.',
    errTime: '시간을 선택해 주세요.',
    errName: '성함을 입력해 주세요.',
    errPhone: '올바른 전화번호를 입력해 주세요 (베트남 번호 또는 국가번호 포함, 예: +82…).',
    errEmail: '올바른 이메일 주소를 입력해 주세요 (예: name@gmail.com).',
    errSend: '요청을 보내지 못했습니다. 다시 시도하시거나 핫라인으로 전화해 주세요.',
    errNetwork: '연결이 끊어졌습니다. 다시 시도하시거나 핫라인으로 전화해 주세요.',
    doneTitle: '테이블 예약 요청이 접수되었습니다',
    doneBefore: '레스토랑에서 ',
    doneAfter: (guests: number) => ` 번호로 전화드려 ${guests}명 테이블 예약을 확정해 드립니다.`,
    bookAnother: '다른 테이블 예약하기',
    chosen: '선택한 메뉴',
    date: '날짜',
    today: '오늘',
    tomorrow: '내일',
    otherDay: '다른 날짜',
    time: '시간',
    morning: '오전',
    afternoon: '오후',
    evening: '저녁',
    noSlots: '오늘은 예약 가능한 시간이 없습니다. 다른 날짜를 선택해 주세요.',
    guests: '인원',
    guestsAria: '인원',
    occasion: '방문 목적',
    fullName: '성함',
    phone: '전화번호',
    email: '이메일',
    address: '주소 (선택)',
    note: '추가 요청사항 (선택)',
    notePlaceholder: '예: 호숫가 자리, 생일 케이크 준비, 어린이 동반…',
    submit: '테이블 예약 요청 보내기',
    orCall: (hotline: string) => `또는 전화 문의 ${hotline}`,
    disclaimer:
      '자리를 미리 잡아 두는 예약 요청이며 지금 결제하실 필요는 없습니다. 예약 시간 전에 직원이 전화로 확정해 드립니다.',
  },
} satisfies Record<SiteLang, unknown>;

/** Chữ riêng khi khung dùng để đặt gói golf (ra sân, sân tập, học) thay cho đặt bàn. */
const G = {
  vi: {
    doneTitle: 'Đã nhận yêu cầu đặt lịch',
    doneBefore: 'Lotus Golf sẽ gọi số ',
    doneAfter: (people: number) =>
      ` để xác nhận lịch cho ${people} người. Bạn thanh toán tại quầy khi đến.`,
    bookAnother: 'Đặt thêm lịch khác',
    guests: 'Số người',
    guestsAria: 'số người',
    clubRental: 'Thuê gậy',
    total: 'Tạm tính',
    note: 'Ghi chú (không bắt buộc)',
    notePlaceholder: 'Ví dụ: lần đầu chơi golf, thuận tay trái…',
    submit: 'Gửi yêu cầu đặt lịch',
    disclaimer: 'Không cần tài khoản, không thanh toán online. Nhân viên sẽ gọi xác nhận lịch.',
  },
  en: {
    doneTitle: "We've received your request",
    doneBefore: 'Lotus Golf will call ',
    doneAfter: (people: number) =>
      ` to confirm your booking for ${people} ${people === 1 ? 'person' : 'people'}. You pay at the counter when you arrive.`,
    bookAnother: 'Make another booking',
    guests: 'People',
    guestsAria: 'number of people',
    clubRental: 'Club rental',
    total: 'Estimate',
    note: 'Notes (optional)',
    notePlaceholder: 'e.g. first time playing golf, left-handed…',
    submit: 'Send booking request',
    disclaimer: 'No account and no online payment needed. Our staff will call to confirm.',
  },
  ko: {
    doneTitle: '예약 요청이 접수되었습니다',
    doneBefore: 'Lotus Golf에서 ',
    doneAfter: (people: number) =>
      ` 번호로 전화드려 ${people}인 예약을 확인해 드립니다. 결제는 방문 시 카운터에서 하시면 됩니다.`,
    bookAnother: '다른 예약 하기',
    guests: '인원',
    guestsAria: '인원',
    clubRental: '클럽 대여',
    total: '예상 금액',
    note: '요청 사항 (선택)',
    notePlaceholder: '예: 골프는 처음이에요, 왼손잡이…',
    submit: '예약 요청 보내기',
    disclaimer: '회원가입도, 온라인 결제도 필요 없습니다. 직원이 전화로 예약을 확정해 드립니다.',
  },
} satisfies Record<SiteLang, unknown>;

/** Gói golf khách bấm đặt — tên, giá đã theo ngôn ngữ trang. */
export interface GolfBookingService {
  id: string;
  group: 'play' | 'lesson';
  name: string;
  price: number;
  /** Giá hiển thị, ví dụ "200.000đ / người". */
  priceText: string;
  /** Đi đủ N người thì 1 người không tính tiền. */
  freeEvery?: number;
  /** Thuê gậy (chỉ gói chơi golf, khi đang bật trong Admin). */
  clubRental?: { price: number; text: string; description: string } | null;
}

/** Tạm tính như máy chủ (máy chủ vẫn tính lại khi nhận yêu cầu). */
function golfEstimate(service: GolfBookingService, people: number, clubRental: boolean) {
  if (!service.price) return null;
  const every = service.freeEvery ?? 0;
  const free = every > 1 ? Math.floor(people / every) : 0;
  const clubs = clubRental && service.clubRental ? service.clubRental.price * people : 0;
  return service.price * (people - free) + clubs;
}

const PERIODS: [SlotPeriod, typeof Sun][] = [
  ['morning', Sunrise],
  ['afternoon', Sun],
  ['evening', Moon],
];

/** Món khách bấm đặt (combo, thực đơn tiệc) — ghi sẵn vào yêu cầu gửi nhân viên. */
export interface ReserveItem {
  /** Tên hiển thị theo ngôn ngữ trang. */
  name: string;
  /** Tên tiếng Việt gửi về Admin. */
  staffName: string;
  /** Giá hiển thị, ví dụ "599.000đ / Combo". */
  priceText?: string;
}

const chip = (active: boolean) =>
  cn(
    'cursor-pointer rounded-[var(--radius-md)] border transition-colors',
    active
      ? 'border-[var(--color-accent)] bg-[var(--color-accent)] text-white'
      : 'border-[var(--color-border)] bg-[var(--color-surface-raised)] hover:border-[var(--color-border-strong)]',
  );

/**
 * Đặt bàn trước — chỉ GIỮ CHỖ, không đặt món, không thanh toán.
 * Chọn ngày, giờ bằng một chạm. Gửi về "Yêu cầu đặt lịch" trong Admin để nhân viên gọi xác nhận.
 * Giao diện theo `lang`, nhưng dữ liệu gửi đi (dịp, món đã chọn) luôn bằng tiếng Việt.
 * `bare` = không viền/bóng (dùng trong khung đặt nhanh).
 */
export function ReservationForm({
  hotline,
  lang = 'vi',
  item,
  defaultGuests = 2,
  bare = false,
  idPrefix = 'rs',
  golf,
}: {
  hotline: string;
  lang?: SiteLang;
  item?: ReserveItem;
  defaultGuests?: number;
  bare?: boolean;
  /** Có gói golf → khung đặt lịch golf (không có "Dịp", có thuê gậy, tạm tính). */
  golf?: GolfBookingService;
  /** Tiền tố id các ô nhập — khác nhau khi có hai form trên một trang. */
  idPrefix?: string;
}) {
  const t = golf ? { ...T[lang], ...G[lang] } : { ...G[lang], ...T[lang] };
  const days = useMemo(() => nextDays(7), []);
  const [date, setDate] = useState('');
  const [otherDay, setOtherDay] = useState(false);
  const [time, setTime] = useState('');
  const [period, setPeriod] = useState<SlotPeriod>(golf ? 'morning' : 'evening');
  const [clubRental, setClubRental] = useState(false);
  const [guests, setGuests] = useState(defaultGuests);
  const [occasion, setOccasion] = useState(OCCASIONS[0]!);
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');
  const [note, setNote] = useState('');
  const [website, setWebsite] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [sending, setSending] = useState(false);
  const [done, setDone] = useState(false);

  const id = (name: string) => `${idPrefix}-${name}`;
  const chosen = golf ?? item;
  const ChosenIcon = golf ? (golf.group === 'lesson' ? GraduationCap : Flag) : UtensilsCrossed;
  const estimate = golf ? golfEstimate(golf, guests, clubRental) : null;
  const slots = date ? availableSlots(date, TIME_SLOTS) : TIME_SLOTS;
  const periodsWithSlots = PERIODS.filter(([p]) => slots.some((s) => slotPeriod(s) === p));
  // Buổi đang chọn hết giờ (ví dụ hôm nay đã qua buổi sáng) → chuyển sang buổi còn giờ.
  const activePeriod = periodsWithSlots.some(([p]) => p === period)
    ? period
    : (periodsWithSlots[0]?.[0] ?? period);
  const periodSlots = slots.filter((s) => slotPeriod(s) === activePeriod);

  const fmtDay = (iso: string, opts: Intl.DateTimeFormatOptions) =>
    new Intl.DateTimeFormat(LOCALE[lang], { timeZone: 'UTC', ...opts }).format(
      new Date(`${iso}T00:00:00Z`),
    );

  const chooseDate = (d: string) => {
    setDate(d);
    if (time && !availableSlots(d, TIME_SLOTS).includes(time)) setTime('');
  };

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    setError(null);
    if (!date) return setError(t.errDate);
    if (!time) return setError(t.errTime);
    if (fullName.trim().length < 2) return setError(t.errName);
    if (!isValidPhone(phone)) return setError(t.errPhone);
    if (!isValidEmail(email)) return setError(t.errEmail);

    setSending(true);
    try {
      const res = await fetch('/api/booking-requests', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          serviceId: golf ? golf.id : RESTAURANT_SERVICE_ID,
          date,
          time,
          people: guests,
          clubRental: Boolean(golf?.clubRental && clubRental),
          fullName,
          phone,
          email: email.trim(),
          address,
          note: golf
            ? note.trim().slice(0, 500)
            : [item ? `Đặt: ${item.staffName}` : '', `Dịp: ${occasion}`, note.trim()]
                .filter(Boolean)
                .join('. ')
                .slice(0, 500),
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

  const shell = bare
    ? ''
    : 'rounded-[var(--radius-xl)] bg-[var(--color-surface-raised)] p-5 shadow-[var(--shadow-card)] md:p-7';

  if (done) {
    return (
      <div className={cn('py-4 text-center', shell)}>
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
    <form onSubmit={submit} noValidate className={cn('grid min-w-0 gap-5', shell)}>
      {chosen ? (
        <div className="flex items-center gap-3 rounded-[var(--radius-lg)] border border-[var(--color-champagne-300)] bg-[var(--color-champagne-50)] p-3">
          <ChosenIcon className="size-5 shrink-0 text-[var(--color-accent)]" aria-hidden />
          <div className="min-w-0">
            <p className="text-xs text-[var(--color-muted)]">{t.chosen}</p>
            <p className="font-medium">{chosen.name}</p>
            {chosen.priceText ? (
              <p className="text-sm font-semibold text-[var(--color-accent)] tabular-nums">
                {chosen.priceText}
              </p>
            ) : null}
          </div>
        </div>
      ) : null}

      {/* Ngày: một chạm */}
      <fieldset className="min-w-0">
        <legend className="mb-2 text-sm font-medium">
          {t.date} <span className="text-[var(--color-danger)]">*</span>
        </legend>
        <div
          role="radiogroup"
          aria-label={t.date}
          className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1"
        >
          {days.map((d, i) => {
            const active = !otherDay && date === d;
            return (
              <button
                key={d}
                type="button"
                role="radio"
                aria-checked={active}
                onClick={() => {
                  setOtherDay(false);
                  chooseDate(d);
                }}
                className={cn('flex w-16 shrink-0 flex-col items-center py-2', chip(active))}
              >
                <span
                  className={cn(
                    'text-[11px]',
                    active ? 'text-white/85' : 'text-[var(--color-muted)]',
                  )}
                >
                  {i === 0 ? t.today : i === 1 ? t.tomorrow : fmtDay(d, { weekday: 'short' })}
                </span>
                <span className="text-base leading-tight font-semibold tabular-nums">
                  {fmtDay(d, { day: 'numeric', month: 'numeric' })}
                </span>
              </button>
            );
          })}
          <button
            type="button"
            role="radio"
            aria-checked={otherDay}
            onClick={() => {
              setOtherDay(true);
              setDate('');
            }}
            className={cn('w-20 shrink-0 px-2 py-2 text-xs font-medium', chip(otherDay))}
          >
            {t.otherDay}
          </button>
        </div>
        {otherDay ? (
          <Input
            id={id('date')}
            type="date"
            aria-label={t.otherDay}
            min={isoDate(nowVN())}
            value={date}
            onChange={(e) => chooseDate(e.target.value)}
            className="mt-2 max-w-xs"
          />
        ) : null}
      </fieldset>

      {/* Giờ: chọn buổi rồi chọn giờ */}
      <fieldset className="min-w-0">
        <legend className="mb-2 text-sm font-medium">
          {t.time} <span className="text-[var(--color-danger)]">*</span>
        </legend>
        {periodsWithSlots.length === 0 ? (
          <p className="text-sm text-[var(--color-muted)]">{t.noSlots}</p>
        ) : (
          <>
            <div className="mb-2 inline-flex rounded-full border border-[var(--color-border)] p-1">
              {periodsWithSlots.map(([p, Icon]) => (
                <button
                  key={p}
                  type="button"
                  aria-pressed={activePeriod === p}
                  onClick={() => setPeriod(p)}
                  className={cn(
                    'flex cursor-pointer items-center gap-1.5 rounded-full px-3 py-1.5 text-sm transition-colors',
                    activePeriod === p
                      ? 'bg-[var(--color-accent)] text-white'
                      : 'text-[var(--color-muted)] hover:text-[var(--color-foreground)]',
                  )}
                >
                  <Icon className="size-3.5" aria-hidden />
                  {t[p]}
                </button>
              ))}
            </div>
            <div
              role="radiogroup"
              aria-label={t.time}
              className="grid grid-cols-4 gap-2 sm:grid-cols-6"
            >
              {periodSlots.map((slot) => (
                <button
                  key={slot}
                  type="button"
                  role="radio"
                  aria-checked={time === slot}
                  onClick={() => setTime(slot)}
                  className={cn('py-2 text-sm tabular-nums', chip(time === slot))}
                >
                  {slot}
                </button>
              ))}
            </div>
          </>
        )}
      </fieldset>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="flex items-center justify-between gap-3 sm:flex-col sm:items-start sm:gap-1.5">
          <span className="text-sm font-medium">{t.guests}</span>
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
        {golf ? (
          golf.clubRental ? (
            <label className="flex cursor-pointer items-center gap-3 self-end rounded-[var(--radius-md)] border border-[var(--color-border)] p-3">
              <span className="min-w-0 flex-1">
                <span className="block text-sm font-medium">
                  {t.clubRental} · {golf.clubRental.text}
                </span>
                {golf.clubRental.description ? (
                  <span className="mt-0.5 block text-xs text-[var(--color-muted)]">
                    {golf.clubRental.description}
                  </span>
                ) : null}
              </span>
              <Switch
                checked={clubRental}
                onCheckedChange={setClubRental}
                aria-label={t.clubRental}
              />
            </label>
          ) : (
            <div aria-hidden className="max-sm:hidden" />
          )
        ) : (
          <Field label={t.occasion} htmlFor={id('occasion')}>
            <Select
              id={id('occasion')}
              value={occasion}
              onChange={(e) => setOccasion(e.target.value)}
            >
              {OCCASIONS.map((o, i) => (
                <option key={o} value={o}>
                  {t.occasions[i]}
                </option>
              ))}
            </Select>
          </Field>
        )}
        <Field label={t.fullName} htmlFor={id('name')} required>
          <Input
            id={id('name')}
            autoComplete="name"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
          />
        </Field>
        <Field label={t.phone} htmlFor={id('phone')} required>
          <Input
            id={id('phone')}
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
          />
        </Field>
        <Field label={t.email} htmlFor={id('email')} required>
          <Input
            id={id('email')}
            type="email"
            inputMode="email"
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </Field>
        <Field label={t.address} htmlFor={id('address')}>
          <Input
            id={id('address')}
            autoComplete="street-address"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
          />
        </Field>
      </div>

      <Field label={t.note} htmlFor={id('note')}>
        <Textarea
          id={id('note')}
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
          className="rounded-[var(--radius-md)] bg-[var(--color-danger)]/10 p-3 text-sm text-[var(--color-danger)]"
        >
          {error}
        </p>
      ) : null}

      {estimate ? (
        <p className="flex items-baseline justify-between gap-3 border-t border-[var(--color-border)] pt-4">
          <span className="text-sm text-[var(--color-muted)]">{t.total}</span>
          <span className="text-2xl font-semibold text-[var(--color-accent)] tabular-nums">
            {`${new Intl.NumberFormat('vi-VN').format(estimate)}đ`}
          </span>
        </p>
      ) : null}

      <div className="flex flex-wrap items-center gap-4">
        <Button
          type="submit"
          variant="accent"
          size="lg"
          loading={sending}
          className="max-sm:w-full"
        >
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
      <p className="-mt-2 text-xs text-[var(--color-muted)]">{t.disclaimer}</p>
    </form>
  );
}
