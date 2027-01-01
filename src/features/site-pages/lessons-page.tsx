import { ArrowRight, CheckCircle2 } from 'lucide-react';
import type { Metadata } from 'next';
import Link from 'next/link';

import { PageHero } from '@/components/common/page-hero';
import { Section, SectionHeader } from '@/components/common/section';
import { ServiceCard } from '@/components/services/catalog-blocks';
import { Button } from '@/components/ui/button';
import { MEDIA } from '@/constants/media';
import { visibleServices } from '@/data/catalog';
import { localePath, type SiteLang } from '@/lib/i18n/site';
import { localizeCatalog } from '@/lib/i18n/translate-catalog';
import { buildMetadata } from '@/lib/seo';
import { getCatalog } from '@/server/services/serviceCatalogService';
import { getContactSettings } from '@/server/services/settingsService';

const T = {
  vi: {
    metaTitle: 'Học golf cho người mới cùng huấn luyện viên',
    metaDescription:
      'Học golf từ con số 0 cùng huấn luyện viên tại Lotus Golf: học nhóm, học và chơi, kèm riêng 1 kèm 1. Đăng ký online, không cần tài khoản.',
    keywords: ['học golf', 'học golf cho người mới', 'huấn luyện viên golf', 'Lotus Golf'],
    eyebrow: 'Học golf',
    title: 'Bắt đầu chơi golf cùng huấn luyện viên',
    description:
      'Không cần biết gì trước. Huấn luyện viên hướng dẫn từ cách cầm gậy đến khi bạn tự tin ra sân 9 hố.',
    breadcrumb: 'Học golf',
    packagesEyebrow: 'Gói học',
    packagesTitle: 'Chọn cách học phù hợp',
    packagesDescription:
      'Gói ghi “Liên hệ” sẽ được tư vấn và báo giá theo trình độ, số buổi. Bấm Tư vấn để nhắn Zalo ngay.',
    stepsEyebrow: 'Đơn giản',
    stepsTitle: 'Đăng ký trong 3 bước',
    steps: [
      'Chọn gói học và gửi đăng ký.',
      'Lotus gọi tư vấn, xếp lịch với huấn luyện viên.',
      'Đến sân — gậy và bóng có sẵn, bạn chỉ cần trang phục thoải mái.',
    ],
    stepLabel: (n: number) => `Bước ${n}.`,
    signUp: 'Đăng ký học',
  },
  en: {
    metaTitle: 'Golf Lessons for Beginners with a Coach',
    metaDescription:
      'Learn golf from scratch with a coach at Lotus Golf: group lessons, learn-and-play sessions and private one-to-one coaching. Sign up online, no account needed.',
    keywords: [
      'golf lessons',
      'golf lessons for beginners',
      'golf coach',
      'golf lessons Ho Chi Minh City',
      'Lotus Golf',
    ],
    eyebrow: 'Golf lessons',
    title: 'Start playing golf with a coach',
    description:
      'No experience needed. Your coach takes you from how to hold a club all the way to stepping confidently onto the 9-hole course.',
    breadcrumb: 'Golf lessons',
    packagesEyebrow: 'Lesson packages',
    packagesTitle: 'Choose the way you want to learn',
    packagesDescription:
      'Packages marked “Contact us” are quoted after a quick chat, based on your level and number of sessions. Tap Ask us to message us on Zalo right away.',
    stepsEyebrow: 'Easy',
    stepsTitle: 'Sign up in 3 steps',
    steps: [
      'Choose a lesson package and send your sign-up.',
      'Lotus calls you to talk it through and book your sessions with a coach.',
      'Come to the course — clubs and balls are provided, you just need comfortable clothes.',
    ],
    stepLabel: (n: number) => `Step ${n}.`,
    signUp: 'Sign up for lessons',
  },
  ko: {
    metaTitle: '골프 레슨 — 코치와 함께하는 레슨 패키지',
    metaDescription:
      'Lotus Golf에서 코치와 함께 골프를 처음부터 배워 보세요. 그룹 레슨, 레슨+라운드, 1:1 개인 레슨을 제공합니다. 회원가입 없이 온라인으로 신청하세요.',
    keywords: ['골프 레슨', '초보 골프 레슨', '골프 코치', '호치민 골프 레슨', 'Lotus Golf'],
    eyebrow: '골프 레슨',
    title: '코치와 함께 골프를 시작하세요',
    description:
      '사전 경험이 없어도 괜찮습니다. 그립 잡는 법부터 9홀 코스에 자신 있게 나설 때까지 코치가 차근차근 지도해 드립니다.',
    breadcrumb: '골프 레슨',
    packagesEyebrow: '레슨 패키지',
    packagesTitle: '나에게 맞는 레슨을 선택하세요',
    packagesDescription:
      '“문의”로 표시된 패키지는 실력과 레슨 횟수에 맞춰 상담 후 요금을 안내해 드립니다. 상담 버튼을 누르면 바로 Zalo로 문의하실 수 있습니다.',
    stepsEyebrow: '간편 신청',
    stepsTitle: '3단계로 간편하게 신청하세요',
    steps: [
      '레슨 패키지를 선택하고 신청서를 보내 주세요.',
      'Lotus에서 전화로 상담해 드리고 코치와 레슨 일정을 잡아 드립니다.',
      '골프장에 오시기만 하면 됩니다. 클럽과 공은 모두 준비되어 있으니 편한 복장만 갖춰 오세요.',
    ],
    stepLabel: (n: number) => `${n}단계.`,
    signUp: '레슨 신청하기',
  },
} satisfies Record<SiteLang, unknown>;

export function lessonsMetadata(lang: SiteLang): Metadata {
  const t = T[lang];
  return buildMetadata({
    lang,
    title: t.metaTitle,
    description: t.metaDescription,
    path: '/hoc-golf',
    image: MEDIA.hero.academy,
    keywords: t.keywords,
  });
}

export async function LessonsPage({ lang }: { lang: SiteLang }) {
  const t = T[lang];
  const href = (path: string) => localePath(lang, path);
  const [rawCatalog, contact] = await Promise.all([getCatalog(), getContactSettings()]);
  const catalog = localizeCatalog(rawCatalog, lang);
  const lessons = visibleServices(catalog, 'lesson');

  return (
    <>
      <PageHero
        lang={lang}
        eyebrow={t.eyebrow}
        title={t.title}
        description={t.description}
        image={MEDIA.hero.academy}
        breadcrumbs={[{ label: t.breadcrumb }]}
      />

      <Section>
        <SectionHeader
          eyebrow={t.packagesEyebrow}
          title={t.packagesTitle}
          description={t.packagesDescription}
        />
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {lessons.map((service) => (
            <ServiceCard
              key={service.id}
              service={service}
              consultHref={contact.zalo}
              lang={lang}
            />
          ))}
        </div>
      </Section>

      <Section tone="surface">
        <div className="mx-auto max-w-2xl text-center">
          <SectionHeader align="center" eyebrow={t.stepsEyebrow} title={t.stepsTitle} />
          <ol className="space-y-4 text-left">
            {t.steps.map((step, i) => (
              <li key={step} className="flex gap-3">
                <CheckCircle2
                  className="mt-0.5 size-5 shrink-0 text-[var(--color-accent)]"
                  aria-hidden
                />
                <span>
                  <strong>{t.stepLabel(i + 1)}</strong> {step}
                </span>
              </li>
            ))}
          </ol>
          <Button asChild variant="accent" size="lg" className="mt-10">
            <Link href={href(`/dat-lich?dich-vu=${lessons[0]?.id ?? ''}`)}>
              {t.signUp}
              <ArrowRight aria-hidden />
            </Link>
          </Button>
        </div>
      </Section>
    </>
  );
}
