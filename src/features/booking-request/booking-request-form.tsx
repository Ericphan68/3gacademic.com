'use client';

import { CalendarCheck, CheckCircle2, Phone } from 'lucide-react';
import Link from 'next/link';
import { useMemo, useState } from 'react';

import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import {
  Checkbox,
  Field,
  Input,
  Label,
  QuantityStepper,
  Select,
  Textarea,
} from '@/components/ui/form-fields';
import {
  estimatePrice,
  RESTAURANT_SERVICE_ID,
  TIME_SLOTS,
  visibleServices,
  type Catalog,
} from '@/data/catalog';
import { localePath, type SiteLang } from '@/lib/i18n/site';
import { cn } from '@/lib/utils';

/** Hôm nay theo giờ máy khách, dạng YYYY-MM-DD. */
function today(): string {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

const T = {
  vi: {
    errDateTime: 'Vui lòng chọn ngày và giờ.',
    errName: 'Vui lòng nhập họ tên.',
    errPhone: 'Số điện thoại không hợp lệ.',
    errSend: 'Chưa gửi được yêu cầu. Vui lòng thử lại.',
    errNetwork: 'Mất kết nối. Vui lòng thử lại hoặc gọi hotline.',
    doneTitle: 'Đã nhận yêu cầu của bạn',
    doneBefore: 'Lotus Golf sẽ gọi số ',
    doneAfter: ' để xác nhận lịch. Bạn thanh toán tại quầy khi đến.',
    doneTotal: 'Tạm tính: ',
    home: 'Về trang chủ',
    call: 'Gọi',
    step1: '1. Chọn dịch vụ',
    groupPlay: 'Chơi golf',
    groupLesson: 'Học golf',
    groupRestaurant: 'Nhà hàng',
    quote: 'Liên hệ báo giá',
    restaurantOption: 'Đặt bàn / đặt tiệc',
    restaurantMeta: 'Thanh toán theo món gọi',
    clubRental: 'Thuê gậy',
    step2: '2. Ngày, giờ và số người',
    date: 'Ngày',
    time: 'Giờ',
    chooseTime: 'Chọn giờ',
    people: 'Số người',
    peopleAria: 'số người',
    step3: '3. Thông tin liên hệ',
    name: 'Họ và tên',
    phone: 'Số điện thoại',
    phoneHelper: 'Lotus sẽ gọi số này để xác nhận.',
    note: 'Ghi chú',
    notePlaceholderRestaurant: 'Ví dụ: tiệc sinh nhật 10 người, cần bàn ngoài trời…',
    notePlaceholder: 'Ví dụ: lần đầu chơi golf, tay trái…',
    estimate: 'Tạm tính',
    restaurantBooking: 'Đặt bàn nhà hàng',
    total: 'Tổng',
    restaurantPay: 'Thanh toán theo món gọi tại nhà hàng.',
    quoteLater: 'Lotus sẽ tư vấn và báo giá khi gọi xác nhận.',
    noAccount: 'Không cần tài khoản, không thanh toán online. Bạn trả tiền tại quầy.',
    submit: 'Gửi yêu cầu đặt lịch',
    orCall: 'Hoặc gọi',
  },
  en: {
    errDateTime: 'Please choose a date and time.',
    errName: 'Please enter your full name.',
    errPhone: 'Please enter a valid Vietnamese phone number (e.g. 0901 234 567 or +84…).',
    errSend: "We couldn't send your request. Please try again.",
    errNetwork: 'Connection lost. Please try again or call our hotline.',
    doneTitle: "We've received your request",
    doneBefore: 'Lotus Golf will call ',
    doneAfter: ' to confirm your booking. You pay at the counter when you arrive.',
    doneTotal: 'Estimated total: ',
    home: 'Back to home',
    call: 'Call',
    step1: '1. Choose a service',
    groupPlay: 'Play golf',
    groupLesson: 'Golf lessons',
    groupRestaurant: 'Restaurant',
    quote: 'Price on request',
    restaurantOption: 'Table / party booking',
    restaurantMeta: 'Pay for what you order',
    clubRental: 'Club rental',
    step2: '2. Date, time and number of people',
    date: 'Date',
    time: 'Time',
    chooseTime: 'Choose a time',
    people: 'Number of people',
    peopleAria: 'number of people',
    step3: '3. Your contact details',
    name: 'Full name',
    phone: 'Phone number',
    phoneHelper: "We'll call this number to confirm.",
    note: 'Notes',
    notePlaceholderRestaurant: 'e.g. birthday party for 10, outdoor table please…',
    notePlaceholder: 'e.g. first time playing golf, left-handed…',
    estimate: 'Estimate',
    restaurantBooking: 'Restaurant table booking',
    total: 'Total',
    restaurantPay: 'Pay for what you order at the restaurant.',
    quoteLater: "We'll advise you and give you a price when we call to confirm.",
    noAccount: 'No account and no online payment needed. You pay at the counter.',
    submit: 'Send booking request',
    orCall: 'Or call',
  },
  ko: {
    errDateTime: '날짜와 시간을 선택해 주세요.',
    errName: '성함을 입력해 주세요.',
    errPhone: '올바른 베트남 전화번호를 입력해 주세요 (예: 0901 234 567 또는 +84…).',
    errSend: '요청을 보내지 못했습니다. 다시 시도해 주세요.',
    errNetwork: '연결이 끊어졌습니다. 다시 시도하시거나 핫라인으로 전화해 주세요.',
    doneTitle: '예약 요청이 접수되었습니다',
    doneBefore: 'Lotus Golf에서 ',
    doneAfter: ' 번호로 전화드려 예약을 확인해 드립니다. 결제는 방문 시 카운터에서 하시면 됩니다.',
    doneTotal: '예상 금액: ',
    home: '홈으로',
    call: '전화',
    step1: '1. 서비스 선택',
    groupPlay: '골프 플레이',
    groupLesson: '골프 레슨',
    groupRestaurant: '레스토랑',
    quote: '가격 문의',
    restaurantOption: '테이블 / 단체 연회 예약',
    restaurantMeta: '주문하신 메뉴만큼 결제',
    clubRental: '클럽 대여',
    step2: '2. 날짜, 시간, 인원',
    date: '날짜',
    time: '시간',
    chooseTime: '시간 선택',
    people: '인원',
    peopleAria: '인원',
    step3: '3. 연락처 정보',
    name: '성함',
    phone: '전화번호',
    phoneHelper: '이 번호로 예약 확인 전화를 드립니다.',
    note: '요청 사항',
    notePlaceholderRestaurant: '예: 10명 생일 파티, 야외 테이블 희망…',
    notePlaceholder: '예: 골프는 처음이에요, 왼손잡이…',
    estimate: '예상 금액',
    restaurantBooking: '레스토랑 테이블 예약',
    total: '합계',
    restaurantPay: '레스토랑에서 주문하신 메뉴만큼 결제하시면 됩니다.',
    quoteLater: '확인 전화 시 상담과 함께 가격을 안내해 드립니다.',
    noAccount: '회원가입도, 온라인 결제도 필요 없습니다. 결제는 현장 카운터에서 하시면 됩니다.',
    submit: '예약 요청 보내기',
    orCall: '또는 전화',
  },
} satisfies Record<SiteLang, unknown>;

/** Tiền theo ngôn ngữ — cùng định dạng với priceTextFor (khác 0). */
const formatMoney = (lang: SiteLang, n: number) =>
  `${new Intl.NumberFormat(lang === 'vi' ? 'vi-VN' : 'en-US').format(n)}đ`;

/** Giá hiển thị — giống priceTextFor trong translate-catalog, không kéo cả từ điển dịch vào bundle client. */
const priceLabel = (lang: SiteLang, price: number) =>
  price ? formatMoney(lang, price) : { vi: 'Liên hệ', en: 'Contact us', ko: '문의' }[lang];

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
    if (!date || !time) return setError(t.errDateTime);
    if (fullName.trim().length < 2) return setError(t.errName);
    if (!/^(0|\+84)\d{9,10}$/.test(phone.replace(/[\s.-]/g, ''))) return setError(t.errPhone);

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

  if (done) {
    return (
      <Card className="mx-auto max-w-xl p-8 text-center md:p-10">
        <CheckCircle2 className="mx-auto size-14 text-[var(--color-accent)]" aria-hidden />
        <h2 className="mt-5 text-2xl md:text-3xl">{t.doneTitle}</h2>
        <p className="mt-3 text-[var(--color-muted)]">
          {t.doneBefore}
          <strong className="text-[var(--color-foreground)]">{phone}</strong>
          {t.doneAfter}
        </p>
        {done.total ? (
          <p className="mt-4 text-lg">
            {t.doneTotal}
            <strong>{money(done.total)}</strong>
          </p>
        ) : null}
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

  return (
    <form onSubmit={submit} className="grid gap-8 lg:grid-cols-[1fr_22rem]" noValidate>
      <div className="space-y-8">
        {/* Bước 1 — Dịch vụ */}
        <Card className="p-5 md:p-7">
          <h2 className="text-xl">{t.step1}</h2>
          <div className="mt-5 space-y-5">
            {[
              { title: t.groupPlay, items: play },
              { title: t.groupLesson, items: lessons },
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
                        meta={s.price ? `${priceLabel(lang, s.price)} / ${s.unit}` : t.quote}
                      />
                    ))}
                  </div>
                </fieldset>
              ) : null,
            )}
            <fieldset>
              <legend className="mb-2 text-xs font-semibold tracking-widest text-[var(--color-muted)] uppercase">
                {t.groupRestaurant}
              </legend>
              <div className="grid gap-2 sm:grid-cols-2">
                <ServiceOption
                  checked={isRestaurant}
                  onSelect={() => setServiceId(RESTAURANT_SERVICE_ID)}
                  title={t.restaurantOption}
                  meta={t.restaurantMeta}
                />
              </div>
            </fieldset>

            {canRentClubs ? (
              <label className="flex cursor-pointer items-start gap-3 rounded-[var(--radius-md)] border border-[var(--color-border)] p-4">
                <Checkbox
                  checked={clubRental}
                  onCheckedChange={(v) => setClubRental(v === true)}
                  aria-label={t.clubRental}
                />
                <span>
                  <span className="block text-sm font-medium">
                    {t.clubRental} · {priceLabel(lang, catalog.clubRental.price)} /{' '}
                    {catalog.clubRental.unit}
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
          <h2 className="text-xl">{t.step2}</h2>
          <div className="mt-5 grid gap-4 sm:grid-cols-3">
            <Field label={t.date} htmlFor="bk-date" required>
              <Input
                id="bk-date"
                type="date"
                min={today()}
                value={date}
                onChange={(e) => setDate(e.target.value)}
              />
            </Field>
            <Field label={t.time} htmlFor="bk-time" required>
              <Select id="bk-time" value={time} onChange={(e) => setTime(e.target.value)}>
                <option value="">{t.chooseTime}</option>
                {TIME_SLOTS.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </Select>
            </Field>
            <div className="flex flex-col gap-1.5">
              <Label>{t.people}</Label>
              <div className="flex h-11 items-center">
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
            </div>
          </div>
        </Card>

        {/* Bước 3 — Liên hệ */}
        <Card className="p-5 md:p-7">
          <h2 className="text-xl">{t.step3}</h2>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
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
            <Field label={t.note} htmlFor="bk-note" className="sm:col-span-2">
              <Textarea
                id="bk-note"
                rows={3}
                placeholder={isRestaurant ? t.notePlaceholderRestaurant : t.notePlaceholder}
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
          <p className="text-xs font-semibold tracking-widest text-[var(--color-muted)] uppercase">
            {t.estimate}
          </p>
          <p className="mt-2 font-medium">{isRestaurant ? t.restaurantBooking : service?.name}</p>
          {estimate.total !== null ? (
            <>
              <ul className="mt-4 space-y-2 text-sm">
                {estimate.lines.map((line) => (
                  <li key={line.label} className="flex justify-between gap-3">
                    <span className="text-[var(--color-muted)]">
                      {lang !== 'vi' && line.label.startsWith('Thuê gậy')
                        ? `${t.clubRental} × ${people}`
                        : line.label}
                    </span>
                    <span className="tabular-nums">{money(line.amount)}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-4 flex items-baseline justify-between border-t border-[var(--color-border)] pt-4">
                <span className="text-sm">{t.total}</span>
                <span className="text-2xl font-semibold text-[var(--color-accent)] tabular-nums">
                  {money(estimate.total)}
                </span>
              </div>
            </>
          ) : (
            <p className="mt-4 text-sm text-[var(--color-muted)]">
              {isRestaurant ? t.restaurantPay : t.quoteLater}
            </p>
          )}
          <p className="mt-4 text-xs text-[var(--color-muted)]">{t.noAccount}</p>

          {error ? (
            <p
              role="alert"
              className="mt-4 rounded-[var(--radius-md)] bg-[var(--color-danger)]/10 p-3 text-sm text-[var(--color-danger)]"
            >
              {error}
            </p>
          ) : null}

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
