'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { Check, Send } from 'lucide-react';
import { useMemo, useState } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';
import { z } from 'zod';

import { Button } from '@/components/ui/button';
import { Field, Input, Select, Textarea } from '@/components/ui/form-fields';
import type { SiteLang } from '@/lib/i18n/site';
import { sanitizeText } from '@/lib/utils';
import { useAccountStore } from '@/store/useAccountStore';

/** Giá trị chủ đề luôn lưu bằng tiếng Việt (nhân viên đọc); chỉ nhãn hiển thị được dịch. */
const TOPICS = [
  'Đặt lịch và giờ mở cửa',
  'Học golf và huấn luyện viên',
  'Hội viên và ví Lotus',
  'Sự kiện và giải đấu',
  'Doanh nghiệp và đoàn khách',
  'Góp ý về dịch vụ',
  'Nội dung khác',
];

const T = {
  vi: {
    errName: 'Vui lòng nhập họ tên',
    errEmailRequired: 'Vui lòng nhập email',
    errEmail: 'Email chưa đúng định dạng',
    errPhone: 'Số điện thoại gồm 10 chữ số, bắt đầu bằng 0',
    errTopic: 'Vui lòng chọn chủ đề',
    errMessageMin: 'Nội dung tối thiểu 10 ký tự',
    errMessageMax: 'Nội dung tối đa 1000 ký tự',
    topics: TOPICS,
    toastTitle: 'Đã gửi liên hệ',
    toastDescription: 'Lotus phản hồi trong giờ làm việc, thường dưới 30 phút.',
    thanksTitle: 'Cảm ơn bạn đã liên hệ',
    thanksText:
      'Lotus đã nhận được tin nhắn của bạn và sẽ phản hồi trong giờ làm việc, thường dưới 30 phút. Nếu cần gấp, bạn gọi hotline để được hỗ trợ ngay.',
    sendAnother: 'Gửi tin nhắn khác',
    formTitle: 'Gửi tin nhắn cho Lotus',
    formDescription: 'Điền thông tin bên dưới, đội chăm sóc khách hàng sẽ liên hệ lại.',
    name: 'Họ và tên',
    namePlaceholder: 'Nguyễn Văn A',
    email: 'Email',
    emailPlaceholder: 'email@cua-ban.com',
    phone: 'Số điện thoại',
    topic: 'Chủ đề',
    topicPlaceholder: 'Chọn chủ đề bạn quan tâm',
    message: 'Nội dung',
    messagePlaceholder: 'Bạn cần Lotus hỗ trợ điều gì?',
    privacy: 'Thông tin bạn gửi được bảo mật và chỉ dùng để Lotus liên hệ, tư vấn cho bạn.',
    submit: 'Gửi tin nhắn',
  },
  en: {
    errName: 'Please enter your full name',
    errEmailRequired: 'Please enter your email',
    errEmail: 'Please enter a valid email address',
    errPhone: 'Phone number must have 10 digits and start with 0',
    errTopic: 'Please choose a topic',
    errMessageMin: 'Message must be at least 10 characters',
    errMessageMax: 'Message must be at most 1000 characters',
    topics: [
      'Bookings and opening hours',
      'Golf lessons and coaches',
      'Membership and Lotus wallet',
      'Events and tournaments',
      'Corporate and group visits',
      'Feedback on our service',
      'Something else',
    ],
    toastTitle: 'Message sent',
    toastDescription: 'Lotus replies during opening hours, usually within 30 minutes.',
    thanksTitle: 'Thank you for getting in touch',
    thanksText:
      "We've received your message and will reply during opening hours, usually within 30 minutes. If it's urgent, please call our hotline for immediate help.",
    sendAnother: 'Send another message',
    formTitle: 'Send Lotus a message',
    formDescription: 'Fill in the details below and our customer care team will get back to you.',
    name: 'Full name',
    namePlaceholder: 'John Smith',
    email: 'Email',
    emailPlaceholder: 'you@example.com',
    phone: 'Phone number',
    topic: 'Topic',
    topicPlaceholder: 'Choose a topic',
    message: 'Message',
    messagePlaceholder: 'How can Lotus help you?',
    privacy: 'Your details are kept private and used only for Lotus to contact and advise you.',
    submit: 'Send message',
  },
  ko: {
    errName: '성함을 입력해 주세요',
    errEmailRequired: '이메일을 입력해 주세요',
    errEmail: '이메일 형식이 올바르지 않습니다',
    errPhone: '전화번호는 0으로 시작하는 10자리 숫자여야 합니다',
    errTopic: '문의 주제를 선택해 주세요',
    errMessageMin: '내용을 10자 이상 입력해 주세요',
    errMessageMax: '내용은 최대 1000자까지 입력할 수 있습니다',
    topics: [
      '예약 및 영업시간',
      '골프 레슨 및 코치',
      '멤버십 및 Lotus 지갑',
      '이벤트 및 대회',
      '기업 및 단체 방문',
      '서비스 의견',
      '기타 문의',
    ],
    toastTitle: '문의가 전송되었습니다',
    toastDescription: 'Lotus에서 영업시간 내에 보통 30분 이내로 답변해 드립니다.',
    thanksTitle: '문의해 주셔서 감사합니다',
    thanksText:
      '메시지를 잘 받았습니다. 영업시간 내에 보통 30분 이내로 답변해 드립니다. 급한 용무는 핫라인으로 전화 주시면 바로 도와드리겠습니다.',
    sendAnother: '다른 메시지 보내기',
    formTitle: 'Lotus에 메시지 보내기',
    formDescription: '아래 정보를 입력해 주시면 고객 지원팀이 연락드리겠습니다.',
    name: '성함',
    namePlaceholder: '홍길동',
    email: '이메일',
    emailPlaceholder: 'you@example.com',
    phone: '전화번호',
    topic: '문의 주제',
    topicPlaceholder: '문의 주제를 선택해 주세요',
    message: '문의 내용',
    messagePlaceholder: '어떤 도움이 필요하신가요?',
    privacy: '보내주신 정보는 안전하게 보호되며, Lotus가 연락 및 상담을 위해서만 사용합니다.',
    submit: '메시지 보내기',
  },
} satisfies Record<SiteLang, unknown>;

function makeSchema(t: (typeof T)[SiteLang]) {
  return z.object({
    fullName: z.string().min(2, t.errName),
    email: z.string().min(1, t.errEmailRequired).email(t.errEmail),
    phone: z.string().regex(/^0\d{9}$/, t.errPhone),
    topic: z.string().min(1, t.errTopic),
    message: z.string().min(10, t.errMessageMin).max(1000, t.errMessageMax),
  });
}

type FormValues = z.infer<ReturnType<typeof makeSchema>>;

export function ContactForm({ lang = 'vi' }: { lang?: SiteLang }) {
  const t = T[lang];
  const schema = useMemo(() => makeSchema(t), [t]);
  const addLead = useAccountStore((state) => state.addLead);
  const [submitted, setSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { topic: '', message: '' },
  });

  const onSubmit = async (values: FormValues) => {
    await new Promise((resolve) => setTimeout(resolve, 600));

    addLead({
      type: 'contact',
      summary: `${values.fullName} — ${values.topic}`,
      payload: {
        fullName: sanitizeText(values.fullName, 120),
        email: values.email,
        phone: values.phone,
        topic: values.topic,
        message: sanitizeText(values.message, 1000),
      },
    });

    setSubmitted(true);
    reset();
    toast.success(t.toastTitle, { description: t.toastDescription });
  };

  if (submitted) {
    return (
      <div className="rounded-[var(--radius-lg)] border border-[var(--color-golf-200)] bg-[var(--color-golf-50)] p-8 text-center">
        <span className="mx-auto mb-4 flex size-14 items-center justify-center rounded-full bg-[var(--color-accent)] text-white">
          <Check className="size-7" strokeWidth={3} aria-hidden />
        </span>
        <h3 className="text-xl">{t.thanksTitle}</h3>
        <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-[var(--color-golf-800)]">
          {t.thanksText}
        </p>
        <Button variant="outline" className="mt-6" onClick={() => setSubmitted(false)}>
          {t.sendAnother}
        </Button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="space-y-5 rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface-raised)] p-6 md:p-8"
    >
      <div>
        <h3 className="text-xl">{t.formTitle}</h3>
        <p className="mt-1 text-sm text-[var(--color-muted)]">{t.formDescription}</p>
      </div>

      <Field label={t.name} htmlFor="contact-name" required error={errors.fullName?.message}>
        <Input
          id="contact-name"
          placeholder={t.namePlaceholder}
          autoComplete="name"
          invalid={Boolean(errors.fullName)}
          {...register('fullName')}
        />
      </Field>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label={t.email} htmlFor="contact-email" required error={errors.email?.message}>
          <Input
            id="contact-email"
            type="email"
            placeholder={t.emailPlaceholder}
            autoComplete="email"
            invalid={Boolean(errors.email)}
            {...register('email')}
          />
        </Field>

        <Field label={t.phone} htmlFor="contact-phone" required error={errors.phone?.message}>
          <Input
            id="contact-phone"
            type="tel"
            inputMode="numeric"
            placeholder="0901234567"
            autoComplete="tel"
            invalid={Boolean(errors.phone)}
            {...register('phone')}
          />
        </Field>
      </div>

      <Field label={t.topic} htmlFor="contact-topic" required error={errors.topic?.message}>
        <Select id="contact-topic" invalid={Boolean(errors.topic)} {...register('topic')}>
          <option value="">{t.topicPlaceholder}</option>
          {TOPICS.map((topic, index) => (
            <option key={topic} value={topic}>
              {t.topics[index] ?? topic}
            </option>
          ))}
        </Select>
      </Field>

      <Field label={t.message} htmlFor="contact-message" required error={errors.message?.message}>
        <Textarea
          id="contact-message"
          rows={5}
          placeholder={t.messagePlaceholder}
          invalid={Boolean(errors.message)}
          {...register('message')}
        />
      </Field>

      <p className="text-xs leading-relaxed text-[var(--color-muted)]">{t.privacy}</p>

      <Button type="submit" variant="accent" size="lg" block loading={isSubmitting}>
        <Send aria-hidden />
        {t.submit}
      </Button>
    </form>
  );
}
