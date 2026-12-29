'use client';

import {
  CalendarCheck,
  Check,
  CheckCircle2,
  Flag,
  GraduationCap,
  Moon,
  Phone,
  Sun,
  Sunrise,
  UtensilsCrossed,
} from 'lucide-react';
import Link from 'next/link';
import { useMemo, useState } from 'react';

import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Field, Input, QuantityStepper, Switch, Textarea } from '@/components/ui/form-fields';
import {
  estimatePrice,
  RESTAURANT_SERVICE_ID,
  TIME_SLOTS,
  visibleServices,
  type Catalog,
  type ServiceItem,
} from '@/data/catalog';
import { localePath, type SiteLang } from '@/lib/i18n/site';
import { isValidPhone } from '@/lib/phone';
import { cn } from '@/lib/utils';

/* ------------------------------------------------------------------ */
/* Ngày giờ theo giờ Việt Nam (khớp với API kiểm tra ngày)            */
/* ------------------------------------------------------------------ */

/** "Bây giờ" theo giờ Việt Nam, đọc bằng các hàm getUTC*. */
const nowVN = () => new Date(Date.now() + 7 * 3600_000);
const isoDate = (d: Date) => d.toISOString().slice(0, 10);
/** 7 ngày tới, tính từ hôm nay (giờ Việt Nam). */
function nextDays(count: number): string[] {
  const start = nowVN();
  return Array.from({ length: count }, (_, i) =>
    isoDate(new Date(start.getTime() + i * 86_400_000)),
  );
}
/** Khung giờ còn đặt được: hôm nay thì phải sau giờ hiện tại ít nhất 30 phút. */
function availableSlots(date: string): string[] {
  const now = nowVN();
  if (date !== isoDate(now)) return TIME_SLOTS;
  const minutesNow = now.getUTCHours() * 60 + now.getUTCMinutes() + 30;
  return TIME_SLOTS.filter((slot) => {
    const [h, m] = slot.split(':').map(Number);
    return h! * 60 + m! >= minutesNow;
  });
}
const slotPeriod = (slot: string) => {
  const h = Number(slot.slice(0, 2));
  return h < 12 ? 'morning' : h < 18 ? 'afternoon' : 'evening';
};

/* ------------------------------------------------------------------ */
/* Chữ hiển thị                                                       */
/* ------------------------------------------------------------------ */

const LOCALE: Record<SiteLang, string> = { vi: 'vi-VN', en: 'en-GB', ko: 'ko-KR' };

const T = {
  vi: {
    errService: 'Vui lòng chọn gói dịch vụ.',
    errDate: 'Vui lòng chọn ngày.',
    errTime: 'Vui lòng chọn giờ.',
    errName: 'Vui lòng nhập họ tên.',
    errPhone: 'Số điện thoại chưa đúng. Số nước ngoài vui lòng ghi kèm mã quốc gia, ví dụ +82…',
    errSend: 'Chưa gửi được yêu cầu. Vui lòng thử lại.',
    errNetwork: 'Mất kết nối. Vui lòng thử lại hoặc gọi hotline.',
    doneTitle: 'Đã nhận yêu cầu của bạn',
    doneLead: (phone: string) =>
      `Lotus Golf sẽ gọi ${phone} để xác nhận lịch. Bạn thanh toán tại quầy khi đến.`,
    home: 'Về trang chủ',
    call: 'Gọi',
    step1: 'Bạn muốn đặt gì?',
    step2: 'Khi nào?',
    step3: 'Thông tin của bạn',
    groupPlay: 'Chơi golf',
    groupLesson: 'Học golf',
    groupRestaurant: 'Nhà hàng',
    restaurantTitle: 'Đặt bàn / đặt tiệc',
    restaurantHint: 'Thanh toán theo món gọi. Thực đơn xem ở trang Nhà hàng.',
    quote: 'Liên hệ báo giá',
    clubRental: 'Thuê gậy',
    today: 'Hôm nay',
    tomorrow: 'Ngày mai',
    otherDate: 'Ngày khác',
    morning: 'Sáng',
    afternoon: 'Chiều',
    evening: 'Tối',
    noSlots: 'Hôm nay đã hết giờ đặt — vui lòng chọn ngày khác.',
    pickDateFirst: 'Chọn ngày để xem giờ còn trống.',
    people: 'Số người',
    guests: 'Số khách',
    peopleAria: 'số người',
    name: 'Họ và tên',
    phone: 'Số điện thoại',
    phoneHelper: 'Lotus gọi số này để xác nhận. Số nước ngoài ghi kèm mã quốc gia (+82…).',
    addNote: '+ Thêm ghi chú',
    note: 'Ghi chú',
    notePlaceholderRestaurant: 'Ví dụ: tiệc sinh nhật 10 người, cần bàn ngoài trời…',
    notePlaceholder: 'Ví dụ: lần đầu chơi golf, thuận tay trái…',
    summary: 'Lịch của bạn',
    total: 'Tạm tính',
    restaurantPay: 'Thanh toán theo món gọi',
    quoteLater: 'Báo giá khi gọi xác nhận',
    noAccount: 'Không cần tài khoản, không thanh toán online.',
    submit: 'Gửi yêu cầu đặt lịch',
    submitShort: 'Gửi yêu cầu',
    orCall: 'Hoặc gọi',
    perPerson: 'người',
  },
  en: {
    errService: 'Please choose a package.',
    errDate: 'Please choose a date.',
    errTime: 'Please choose a time.',
    errName: 'Please enter your full name.',
    errPhone:
      'Please check your phone number. For non-Vietnamese numbers add the country code, e.g. +82…',
    errSend: "We couldn't send your request. Please try again.",
    errNetwork: 'Connection lost. Please try again or call our hotline.',
    doneTitle: "We've received your request",
    doneLead: (phone: string) =>
      `Lotus Golf will call ${phone} to confirm. You pay at the counter when you arrive.`,
    home: 'Back to home',
    call: 'Call',
    step1: 'What would you like to book?',
    step2: 'When?',
    step3: 'Your details',
    groupPlay: 'Play golf',
    groupLesson: 'Golf lessons',
    groupRestaurant: 'Restaurant',
    restaurantTitle: 'Table / party booking',
    restaurantHint: 'Pay for what you order. See the menu on the Restaurant page.',
    quote: 'Price on request',
    clubRental: 'Club rental',
    today: 'Today',
    tomorrow: 'Tomorrow',
    otherDate: 'Other date',
    morning: 'Morning',
    afternoon: 'Afternoon',
    evening: 'Evening',
    noSlots: 'No more times today — please choose another day.',
    pickDateFirst: 'Choose a date to see available times.',
    people: 'People',
    guests: 'Guests',
    peopleAria: 'number of people',
    name: 'Full name',
    phone: 'Phone number',
    phoneHelper:
      "We'll call this number to confirm. Include the country code for non-Vietnamese numbers (+82…).",
    addNote: '+ Add a note',
    note: 'Notes',
    notePlaceholderRestaurant: 'e.g. birthday party for 10, outdoor table please…',
    notePlaceholder: 'e.g. first time playing golf, left-handed…',
    summary: 'Your booking',
    total: 'Estimate',
    restaurantPay: 'Pay for what you order',
    quoteLater: 'Price given when we call',
    noAccount: 'No account and no online payment needed.',
    submit: 'Send booking request',
    submitShort: 'Send request',
    orCall: 'Or call',
    perPerson: 'person',
  },
  ko: {
    errService: '패키지를 선택해 주세요.',
    errDate: '날짜를 선택해 주세요.',
    errTime: '시간을 선택해 주세요.',
    errName: '성함을 입력해 주세요.',
    errPhone:
      '전화번호를 확인해 주세요. 베트남 외 번호는 국가번호를 함께 입력해 주세요 (예: +82…).',
    errSend: '요청을 보내지 못했습니다. 다시 시도해 주세요.',
    errNetwork: '연결이 끊어졌습니다. 다시 시도하시거나 핫라인으로 전화해 주세요.',
    doneTitle: '예약 요청이 접수되었습니다',
    doneLead: (phone: string) =>
      `Lotus Golf에서 ${phone} 번호로 전화드려 예약을 확인해 드립니다. 결제는 방문 시 카운터에서 하시면 됩니다.`,
    home: '홈으로',
    call: '전화',
    step1: '무엇을 예약하시겠어요?',
    step2: '언제 방문하세요?',
    step3: '예약자 정보',
    groupPlay: '골프 플레이',
    groupLesson: '골프 레슨',
    groupRestaurant: '레스토랑',
    restaurantTitle: '테이블 / 단체 연회 예약',
    restaurantHint: '주문하신 메뉴만큼 결제합니다. 메뉴는 레스토랑 페이지에서 확인하세요.',
    quote: '가격 문의',
    clubRental: '클럽 대여',
    today: '오늘',
    tomorrow: '내일',
    otherDate: '다른 날짜',
    morning: '오전',
    afternoon: '오후',
    evening: '저녁',
    noSlots: '오늘은 예약 가능한 시간이 없습니다. 다른 날짜를 선택해 주세요.',
    pickDateFirst: '날짜를 선택하면 예약 가능한 시간이 표시됩니다.',
    people: '인원',
    guests: '인원',
    peopleAria: '인원',
    name: '성함',
    phone: '전화번호',
    phoneHelper:
      '이 번호로 예약 확인 전화를 드립니다. 베트남 외 번호는 국가번호를 포함해 주세요 (+82…).',
    addNote: '+ 요청 사항 추가',
    note: '요청 사항',
    notePlaceholderRestaurant: '예: 10명 생일 파티, 야외 테이블 희망…',
    notePlaceholder: '예: 골프는 처음이에요, 왼손잡이…',
    summary: '예약 내용',
    total: '예상 금액',
    restaurantPay: '주문하신 메뉴만큼 결제',
    quoteLater: '확인 전화 시 가격 안내',
    noAccount: '회원가입도, 온라인 결제도 필요 없습니다.',
    submit: '예약 요청 보내기',
    submitShort: '예약 요청',
    orCall: '또는 전화',
    perPerson: '인',
  },
} satisfies Record<SiteLang, unknown>;

type Group = 'play' | 'lesson' | 'restaurant';

const formatMoney = (lang: SiteLang, n: number) =>
  `${new Intl.NumberFormat(lang === 'vi' ? 'vi-VN' : 'en-US').format(n)}đ`;

/* ------------------------------------------------------------------ */
/* Form                                                               */
/* ------------------------------------------------------------------ */

/**
 * Đặt lịch 3 bước trên một trang: chọn dịch vụ → chọn ngày giờ → để lại tên,
 * số điện thoại. Trên điện thoại có thanh dưới cùng luôn hiện tạm tính + nút gửi.
 * Dữ liệu gửi đi giữ nguyên như cũ (serviceId, date, time, people…).
 */
export function BookingRequestForm({
  catalog,
  initialServiceId,
  hotline,
  lang = 'vi',
}: {
  /** Catalog đã dịch (localizeCatalog) — chỉ dùng để hiển thị; dữ liệu gửi đi vẫn là id. */
  catalog: Catalog;
  initialServiceId?: string;
  hotline: string;
  lang?: SiteLang;
}) {
  const t = T[lang];
  const money = (n: number) => formatMoney(lang, n);
  const priceOf = (price: number) => (price ? money(price) : t.quote);

  const byGroup: Record<Exclude<Group, 'restaurant'>, ServiceItem[]> = {
    play: visibleServices(catalog, 'play'),
    lesson: visibleServices(catalog, 'lesson'),
  };
  const groups: { id: Group; label: string; icon: typeof Flag }[] = [
    ...(byGroup.play.length ? [{ id: 'play' as const, label: t.groupPlay, icon: Flag }] : []),
    ...(byGroup.lesson.length
      ? [{ id: 'lesson' as const, label: t.groupLesson, icon: GraduationCap }]
      : []),
    { id: 'restaurant', label: t.groupRestaurant, icon: UtensilsCrossed },
  ];

  // Gói hội viên mua tại quầy — không có trong form.
  const initialService = [...byGroup.play, ...byGroup.lesson].find(
    (s) => s.id === initialServiceId,
  );
  const initialGroup: Group =
    initialServiceId === RESTAURANT_SERVICE_ID
      ? 'restaurant'
      : initialService?.group === 'lesson'
        ? 'lesson'
        : initialService
          ? 'play'
          : groups[0]!.id;

  const [group, setGroup] = useState<Group>(initialGroup);
  const [serviceId, setServiceId] = useState(
    initialGroup === 'restaurant'
      ? RESTAURANT_SERVICE_ID
      : (initialService?.id ?? byGroup[initialGroup]?.[0]?.id ?? ''),
  );
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [people, setPeople] = useState(1);
  const [clubRental, setClubRental] = useState(false);
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [note, setNote] = useState('');
  const [showNote, setShowNote] = useState(false);
  const [website, setWebsite] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [sending, setSending] = useState(false);
  const [done, setDone] = useState<{ total: number | null } | null>(null);

  const isRestaurant = serviceId === RESTAURANT_SERVICE_ID;
  const service = catalog.services.find((s) => s.id === serviceId);
  const canRentClubs = group === 'play' && catalog.clubRental.visible;
  const estimate = useMemo(
    () => estimatePrice(catalog, { serviceId, people, clubRental: canRentClubs && clubRental }),
    [catalog, serviceId, people, clubRental, canRentClubs],
  );

  const days = useMemo(() => nextDays(7), []);
  const slots = date ? availableSlots(date) : [];
  const fmtDay = (iso: string, opts: Intl.DateTimeFormatOptions) =>
    new Intl.DateTimeFormat(LOCALE[lang], { timeZone: 'UTC', ...opts }).format(
      new Date(`${iso}T00:00:00Z`),
    );
  const dateLabel = date
    ? fmtDay(date, { weekday: 'short', day: 'numeric', month: 'numeric' })
    : '';

  const stepDone = [
    Boolean(serviceId),
    Boolean(date && time),
    fullName.trim().length >= 2 && isValidPhone(phone),
  ];

  const chooseGroup = (g: Group) => {
    setGroup(g);
    setServiceId(g === 'restaurant' ? RESTAURANT_SERVICE_ID : (byGroup[g][0]?.id ?? ''));
  };
  const chooseDate = (d: string) => {
    setDate(d);
    // Giờ đã chọn không còn trống ở ngày mới → bỏ chọn.
    if (time && !availableSlots(d).includes(time)) setTime('');
  };

  const fail = (message: string, step: number) => {
    setError(message);
    document
      .getElementById(`bk-step-section-${step + 1}`)
      ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    setError(null);
    if (!serviceId) return fail(t.errService, 0);
    if (!date) return fail(t.errDate, 1);
    if (!time) return fail(t.errTime, 1);
    if (fullName.trim().length < 2) return fail(t.errName, 2);
    if (!isValidPhone(phone)) return fail(t.errPhone, 2);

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
      const data = (await res.json().catch(() => ({}))) as {
        error?: string;
        total?: number | null;
      };
      if (!res.ok) {
        setError(data.error ?? t.errSend);
        return;
      }
      setDone({ total: data.total ?? null });
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch {
      setError(t.errNetwork);
    } finally {
      setSending(false);
    }
  };

  const serviceTitle = isRestaurant ? t.restaurantTitle : (service?.name ?? '');
  const totalText =
    estimate.total !== null ? money(estimate.total) : isRestaurant ? t.restaurantPay : t.quoteLater;

  /* ---------------- Đã gửi ---------------- */
  if (done) {
    return (
      <Card className="mx-auto max-w-xl p-8 text-center md:p-10">
        <CheckCircle2 className="mx-auto size-14 text-[var(--color-accent)]" aria-hidden />
        <h2 className="mt-5 text-2xl md:text-3xl">{t.doneTitle}</h2>
        <p className="mt-3 text-[var(--color-muted)]">{t.doneLead(phone)}</p>
        <dl className="mx-auto mt-6 max-w-sm space-y-2 rounded-[var(--radius-lg)] bg-[var(--color-muted-surface)] p-5 text-left text-sm">
          <SummaryRow label={t.summary} value={serviceTitle} />
          <SummaryRow label={t.step2} value={`${dateLabel} · ${time}`} />
          <SummaryRow label={isRestaurant ? t.guests : t.people} value={String(people)} />
          {done.total ? <SummaryRow label={t.total} value={money(done.total)} strong /> : null}
        </dl>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button asChild variant="accent">
            <Link href={localePath(lang, '/')}>{t.home}</Link>
          </Button>
          <Button asChild variant="outline">
            <a href={`tel:${hotline.replace(/\s/g, '')}`}>
              <Phone aria-hidden />
              {t.call} {hotline}
            </a>
          </Button>
        </div>
      </Card>
    );
  }

  /* ---------------- Form ---------------- */
  return (
    <form
      onSubmit={submit}
      noValidate
      className="grid grid-cols-1 gap-6 pb-28 lg:grid-cols-[minmax(0,1fr)_22rem] lg:gap-8 lg:pb-0"
    >
      <div className="min-w-0 space-y-5">
        {/* Bước 1 — Dịch vụ */}
        <Step index={1} title={t.step1} done={stepDone[0]!}>
          <div role="radiogroup" aria-label={t.step1} className="grid grid-cols-3 gap-2">
            {groups.map((g) => (
              <button
                key={g.id}
                type="button"
                role="radio"
                aria-checked={group === g.id}
                onClick={() => chooseGroup(g.id)}
                className={cn(
                  'flex cursor-pointer flex-col items-center gap-2 rounded-[var(--radius-md)] border px-2 py-3.5 text-center text-sm font-medium transition-colors',
                  group === g.id
                    ? 'border-[var(--color-accent)] bg-[var(--color-golf-50)] text-[var(--color-accent)] ring-1 ring-[var(--color-accent)]'
                    : 'border-[var(--color-border)] hover:border-[var(--color-border-strong)]',
                )}
              >
                <g.icon className="size-5" aria-hidden />
                {g.label}
              </button>
            ))}
          </div>

          {group === 'restaurant' ? (
            <p className="mt-4 rounded-[var(--radius-md)] bg-[var(--color-muted-surface)] p-4 text-sm text-[var(--color-muted)]">
              <span className="block font-medium text-[var(--color-foreground)]">
                {t.restaurantTitle}
              </span>
              {t.restaurantHint}
            </p>
          ) : (
            <ul
              role="radiogroup"
              aria-label={groups.find((g) => g.id === group)?.label}
              className="mt-4 space-y-2"
            >
              {byGroup[group].map((s) => {
                const checked = serviceId === s.id;
                return (
                  <li key={s.id}>
                    <button
                      type="button"
                      role="radio"
                      aria-checked={checked}
                      onClick={() => setServiceId(s.id)}
                      className={cn(
                        'flex w-full cursor-pointer items-center gap-3 rounded-[var(--radius-md)] border p-3.5 text-left transition-colors',
                        checked
                          ? 'border-[var(--color-accent)] bg-[var(--color-golf-50)] ring-1 ring-[var(--color-accent)]'
                          : 'border-[var(--color-border)] hover:border-[var(--color-border-strong)]',
                      )}
                    >
                      <span
                        className={cn(
                          'grid size-5 shrink-0 place-items-center rounded-full border',
                          checked
                            ? 'border-[var(--color-accent)] bg-[var(--color-accent)] text-white'
                            : 'border-[var(--color-border-strong)]',
                        )}
                        aria-hidden
                      >
                        {checked ? <Check className="size-3.5" strokeWidth={3} /> : null}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-sm font-medium">{s.name}</span>
                        {s.duration ? (
                          <span className="block text-xs text-[var(--color-muted)]">
                            {s.duration}
                          </span>
                        ) : null}
                      </span>
                      <span className="shrink-0 text-right text-sm font-semibold text-[var(--color-accent)] tabular-nums">
                        {priceOf(s.price)}
                        {s.price ? (
                          <span className="block text-xs font-normal text-[var(--color-muted)]">
                            / {s.unit}
                          </span>
                        ) : null}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          )}

          {canRentClubs ? (
            <label className="mt-3 flex cursor-pointer items-center gap-3 rounded-[var(--radius-md)] border border-[var(--color-border)] p-3.5">
              <span className="min-w-0 flex-1">
                <span className="block text-sm font-medium">
                  {t.clubRental} · {priceOf(catalog.clubRental.price)} / {catalog.clubRental.unit}
                </span>
                <span className="mt-0.5 block text-xs text-[var(--color-muted)]">
                  {catalog.clubRental.description}
                </span>
              </span>
              <Switch
                checked={clubRental}
                onCheckedChange={setClubRental}
                aria-label={t.clubRental}
              />
            </label>
          ) : null}
        </Step>

        {/* Bước 2 — Ngày, giờ, số người */}
        <Step index={2} title={t.step2} done={stepDone[1]!}>
          <div
            role="radiogroup"
            aria-label={t.step2}
            className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1"
          >
            {days.map((d, i) => {
              const checked = date === d;
              return (
                <button
                  key={d}
                  type="button"
                  role="radio"
                  aria-checked={checked}
                  onClick={() => chooseDate(d)}
                  className={cn(
                    'flex w-[4.5rem] shrink-0 cursor-pointer flex-col items-center rounded-[var(--radius-md)] border py-2.5 transition-colors',
                    checked
                      ? 'border-[var(--color-accent)] bg-[var(--color-accent)] text-white'
                      : 'border-[var(--color-border)] hover:border-[var(--color-border-strong)]',
                  )}
                >
                  <span
                    className={cn(
                      'text-xs',
                      checked ? 'text-white/85' : 'text-[var(--color-muted)]',
                    )}
                  >
                    {i === 0 ? t.today : i === 1 ? t.tomorrow : fmtDay(d, { weekday: 'short' })}
                  </span>
                  <span className="text-lg leading-tight font-semibold tabular-nums">
                    {fmtDay(d, { day: 'numeric' })}
                  </span>
                  <span
                    className={cn(
                      'text-[11px]',
                      checked ? 'text-white/85' : 'text-[var(--color-muted)]',
                    )}
                  >
                    {fmtDay(d, { month: 'short' })}
                  </span>
                </button>
              );
            })}
          </div>
          <div className="mt-3 flex flex-wrap items-center gap-3">
            <label htmlFor="bk-date" className="text-sm text-[var(--color-muted)]">
              {t.otherDate}
            </label>
            <Input
              id="bk-date"
              type="date"
              min={days[0]}
              value={date}
              onChange={(e) => chooseDate(e.target.value)}
              className="h-10 w-auto"
            />
          </div>

          <div className="mt-5">
            {!date ? (
              <p className="text-sm text-[var(--color-muted)]">{t.pickDateFirst}</p>
            ) : slots.length === 0 ? (
              <p className="text-sm text-[var(--color-muted)]">{t.noSlots}</p>
            ) : (
              <div role="radiogroup" aria-label={t.step2} className="space-y-4">
                {(
                  [
                    ['morning', t.morning, Sunrise],
                    ['afternoon', t.afternoon, Sun],
                    ['evening', t.evening, Moon],
                  ] as const
                ).map(([period, label, Icon]) => {
                  const list = slots.filter((s) => slotPeriod(s) === period);
                  if (!list.length) return null;
                  return (
                    <div key={period}>
                      <p className="mb-2 flex items-center gap-1.5 text-xs font-semibold tracking-wide text-[var(--color-muted)] uppercase">
                        <Icon className="size-3.5" aria-hidden />
                        {label}
                      </p>
                      <div className="grid grid-cols-4 gap-2 sm:grid-cols-6">
                        {list.map((slot) => (
                          <button
                            key={slot}
                            type="button"
                            role="radio"
                            aria-checked={time === slot}
                            onClick={() => setTime(slot)}
                            className={cn(
                              'cursor-pointer rounded-[var(--radius-md)] border py-2 text-sm tabular-nums transition-colors',
                              time === slot
                                ? 'border-[var(--color-accent)] bg-[var(--color-accent)] font-semibold text-white'
                                : 'border-[var(--color-border)] hover:border-[var(--color-border-strong)]',
                            )}
                          >
                            {slot}
                          </button>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          <div className="mt-5 flex items-center justify-between gap-4 border-t border-[var(--color-border)] pt-4">
            <span className="text-sm font-medium">{isRestaurant ? t.guests : t.people}</span>
            <QuantityStepper
              value={people}
              onChange={setPeople}
              min={1}
              max={30}
              label={t.peopleAria}
              decreaseLabel={{ vi: 'Giảm', en: 'Decrease', ko: '줄이기' }[lang]}
              increaseLabel={{ vi: 'Tăng', en: 'Increase', ko: '늘리기' }[lang]}
            />
          </div>
        </Step>

        {/* Bước 3 — Liên hệ */}
        <Step index={3} title={t.step3} done={stepDone[2]!}>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label={t.name} htmlFor="bk-name" required>
              <Input
                id="bk-name"
                autoComplete="name"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
              />
            </Field>
            <Field label={t.phone} htmlFor="bk-phone" required helper={t.phoneHelper}>
              <Input
                id="bk-phone"
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
              />
            </Field>
            {showNote || note ? (
              <Field label={t.note} htmlFor="bk-note" className="sm:col-span-2">
                <Textarea
                  id="bk-note"
                  rows={3}
                  autoFocus={showNote && !note}
                  placeholder={isRestaurant ? t.notePlaceholderRestaurant : t.notePlaceholder}
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                />
              </Field>
            ) : (
              <button
                type="button"
                onClick={() => setShowNote(true)}
                className="cursor-pointer justify-self-start text-sm font-medium text-[var(--color-accent)] hover:underline sm:col-span-2"
              >
                {t.addNote}
              </button>
            )}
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
        </Step>
      </div>

      {/* Tóm tắt — máy tính: cột bên phải */}
      <aside className="hidden lg:sticky lg:top-24 lg:block lg:self-start">
        <Card className="p-6">
          <p className="text-xs font-semibold tracking-widest text-[var(--color-muted)] uppercase">
            {t.summary}
          </p>
          <dl className="mt-4 space-y-2.5 text-sm">
            <SummaryRow label={t.step1} value={serviceTitle || '—'} />
            <SummaryRow
              label={t.step2}
              value={date ? `${dateLabel}${time ? ` · ${time}` : ''}` : '—'}
            />
            <SummaryRow label={isRestaurant ? t.guests : t.people} value={String(people)} />
            {canRentClubs && clubRental ? (
              <SummaryRow label={t.clubRental} value={`× ${people}`} />
            ) : null}
          </dl>
          <div className="mt-4 flex items-baseline justify-between gap-3 border-t border-[var(--color-border)] pt-4">
            <span className="text-sm">{t.total}</span>
            <span
              className={cn(
                'text-right font-semibold text-[var(--color-accent)] tabular-nums',
                estimate.total !== null ? 'text-2xl' : 'text-sm',
              )}
            >
              {totalText}
            </span>
          </div>
          <p className="mt-3 text-xs text-[var(--color-muted)]">{t.noAccount}</p>
          {error ? <ErrorBox message={error} className="mt-4" /> : null}
          <Button type="submit" variant="accent" size="lg" block className="mt-5" loading={sending}>
            <CalendarCheck aria-hidden />
            {t.submit}
          </Button>
          <a
            href={`tel:${hotline.replace(/\s/g, '')}`}
            className="mt-3 flex items-center justify-center gap-2 text-sm text-[var(--color-muted)] hover:text-[var(--color-accent)]"
          >
            <Phone className="size-4" aria-hidden />
            {t.orCall} {hotline}
          </a>
        </Card>
      </aside>

      {/* Tóm tắt — điện thoại: thanh dưới cùng luôn hiện */}
      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-[var(--color-border)] bg-[var(--color-background)]/95 px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] shadow-[0_-8px_24px_-12px_rgba(0,0,0,0.25)] backdrop-blur lg:hidden">
        {error ? <ErrorBox message={error} className="mb-2" /> : null}
        <div className="flex items-center gap-3">
          <div className="min-w-0 flex-1">
            <p className="truncate text-xs text-[var(--color-muted)]">
              {[
                serviceTitle,
                date ? `${dateLabel}${time ? ` ${time}` : ''}` : '',
                `${people} ${t.perPerson}`,
              ]
                .filter(Boolean)
                .join(' · ')}
            </p>
            <p
              className={cn(
                'truncate font-semibold text-[var(--color-accent)] tabular-nums',
                estimate.total !== null ? 'text-lg' : 'text-sm',
              )}
            >
              {totalText}
            </p>
          </div>
          <Button type="submit" variant="accent" loading={sending} className="shrink-0">
            {t.submitShort}
          </Button>
        </div>
      </div>
    </form>
  );
}

/* ------------------------------------------------------------------ */
/* Phần phụ                                                           */
/* ------------------------------------------------------------------ */

function Step({
  index,
  title,
  done,
  children,
}: {
  index: number;
  title: string;
  done: boolean;
  children: React.ReactNode;
}) {
  return (
    <section
      id={`bk-step-section-${index}`}
      aria-labelledby={`bk-step-${index}`}
      className="scroll-mt-24"
    >
      <Card className="p-5 md:p-7">
        <h2 id={`bk-step-${index}`} className="mb-4 flex items-center gap-3 text-xl">
          <span
            className={cn(
              'grid size-7 shrink-0 place-items-center rounded-full text-sm font-semibold transition-colors',
              done
                ? 'bg-[var(--color-accent)] text-white'
                : 'bg-[var(--color-muted-surface)] text-[var(--color-muted)]',
            )}
            aria-hidden
          >
            {done ? <Check className="size-4" strokeWidth={3} /> : index}
          </span>
          {title}
        </h2>
        {children}
      </Card>
    </section>
  );
}

function SummaryRow({ label, value, strong }: { label: string; value: string; strong?: boolean }) {
  return (
    <div className="flex justify-between gap-4">
      <dt className="text-[var(--color-muted)]">{label}</dt>
      <dd className={cn('text-right font-medium', strong && 'text-[var(--color-accent)]')}>
        {value}
      </dd>
    </div>
  );
}

function ErrorBox({ message, className }: { message: string; className?: string }) {
  return (
    <p
      role="alert"
      className={cn(
        'rounded-[var(--radius-md)] bg-[var(--color-danger)]/10 p-3 text-sm text-[var(--color-danger)]',
        className,
      )}
    >
      {message}
    </p>
  );
}
