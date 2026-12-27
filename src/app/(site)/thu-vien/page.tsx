import {
  ArrowRight,
  BookOpen,
  CalendarDays,
  Flag,
  HeartHandshake,
  Newspaper,
  ScrollText,
  ShoppingBag,
  Sprout,
  Target,
  type LucideIcon,
} from 'lucide-react';
import Link from 'next/link';

import { PageHero } from '@/components/common/page-hero';
import { Section, SectionHeader } from '@/components/common/section';
import { Badge } from '@/components/ui/badge';
import { EmptyState } from '@/components/ui/states';
import { isKnowledge, KNOWLEDGE_TOPICS, NEWS_TOPICS, topicOf } from '@/constants/blog';
import { MEDIA } from '@/constants/media';
import { buildMetadata } from '@/lib/seo';
import { cn } from '@/lib/utils';
import { listPublishedPosts, type PostCard } from '@/server/services/postService';

export const dynamic = 'force-dynamic';

export const metadata = buildMetadata({
  title: 'Khám phá & tin tức',
  description:
    'Kiến thức golf cho người mới: nhập môn, kỹ thuật, luật và thuật ngữ, dụng cụ, văn hoá sân golf — cùng tin tức và sự kiện tại Lotus Golf.',
  path: '/thu-vien',
  image: MEDIA.lotus.lotusPair,
  keywords: [
    'kiến thức golf',
    'học golf cho người mới',
    'luật golf',
    'tin tức golf',
    'sự kiện golf',
  ],
});

const TOPIC_ICON: Record<string, LucideIcon> = {
  'nhap-mon': Sprout,
  'ky-thuat': Target,
  'luat-golf': ScrollText,
  'dung-cu': ShoppingBag,
  'van-hoa': HeartHandshake,
  'tin-tuc': Newspaper,
  'su-kien': CalendarDays,
};

const fmtDate = (iso: string | null) => (iso ? new Date(iso).toLocaleDateString('vi-VN') : '');

const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v);

export default async function ThuVienPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = await searchParams;
  const posts = await listPublishedPosts();

  const knowledge = posts.filter((p) => isKnowledge(p.category));
  const news = posts.filter((p) => !isKnowledge(p.category));

  // Lọc theo chủ đề: ?chu-de=ky-thuat (kiến thức) · ?loai=su-kien (tin tức & sự kiện)
  const topic = KNOWLEDGE_TOPICS.find((t) => t.slug === one(params['chu-de']));
  const kind = NEWS_TOPICS.find((t) => t.slug === one(params.loai));
  const knowledgeShown = topic
    ? knowledge.filter((p) => topicOf(p.category)?.slug === topic.slug)
    : knowledge;
  const newsShown = kind ? news.filter((p) => topicOf(p.category)?.slug === kind.slug) : news;

  const countIn = (list: PostCard[], slug: string) =>
    list.filter((p) => topicOf(p.category)?.slug === slug).length;

  return (
    <>
      <PageHero
        eyebrow="Khám phá"
        title="Khám phá & tin tức"
        description="Kiến thức golf từ nhập môn đến luật chơi, cùng tin tức và sự kiện mới nhất tại Lotus Golf."
        image={MEDIA.lotus.lotusPair}
        breadcrumbs={[{ label: 'Khám phá & tin tức' }]}
        size="sm"
        actions={
          <div className="flex flex-wrap gap-2 text-sm">
            <a
              href="#kien-thuc"
              className="rounded-full bg-black/40 px-4 py-2 font-medium text-white backdrop-blur transition-colors hover:bg-black/55"
            >
              Kiến thức golf · {knowledge.length} bài
            </a>
            <a
              href="#tin-tuc"
              className="rounded-full bg-black/40 px-4 py-2 font-medium text-white backdrop-blur transition-colors hover:bg-black/55"
            >
              Tin tức & sự kiện · {news.length} bài
            </a>
          </div>
        }
      />

      {/* 1. Kiến thức golf */}
      <Section id="kien-thuc" className="scroll-mt-20">
        <SectionHeader
          eyebrow="Kiến thức golf"
          title="Học golf từ những điều cơ bản"
          description={`${KNOWLEDGE_TOPICS.length} chủ đề · ${knowledge.length} bài viết — chọn chủ đề để đọc theo thứ tự từ dễ đến khó.`}
        />

        <ul className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-5">
          {KNOWLEDGE_TOPICS.map((t) => {
            const Icon = TOPIC_ICON[t.slug] ?? BookOpen;
            const active = topic?.slug === t.slug;
            const count = countIn(knowledge, t.slug);
            return (
              <li key={t.slug}>
                <Link
                  href={active ? '/thu-vien#kien-thuc' : `/thu-vien?chu-de=${t.slug}#kien-thuc`}
                  scroll={false}
                  aria-current={active ? 'true' : undefined}
                  className={cn(
                    'flex h-full flex-col rounded-[var(--radius-lg)] border p-4 transition-colors',
                    active
                      ? 'border-[var(--color-accent)] bg-[var(--color-golf-50)] ring-1 ring-[var(--color-accent)]'
                      : 'border-[var(--color-border)] bg-[var(--color-surface-raised)] hover:border-[var(--color-accent)]',
                  )}
                >
                  <Icon className="size-6 text-[var(--color-accent)]" aria-hidden />
                  <span className="mt-3 leading-snug font-medium">{t.label}</span>
                  <span className="mt-1 hidden flex-1 text-xs leading-relaxed text-[var(--color-muted)] sm:block">
                    {t.description}
                  </span>
                  <span className="mt-3 text-xs font-semibold text-[var(--color-accent)]">
                    {count} bài
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="mt-8 flex items-center justify-between gap-3">
          <h3 className="text-xl">{topic ? topic.label : 'Tất cả bài kiến thức'}</h3>
          {topic ? (
            <Link
              href="/thu-vien#kien-thuc"
              scroll={false}
              className="text-sm font-medium text-[var(--color-accent)] hover:underline"
            >
              Xem tất cả
            </Link>
          ) : null}
        </div>
        <PostGrid posts={knowledgeShown} empty="Chủ đề này chưa có bài viết." />
      </Section>

      {/* 2. Tin tức & sự kiện */}
      <Section tone="surface" id="tin-tuc" className="scroll-mt-20">
        <SectionHeader
          eyebrow="Tin tức & sự kiện"
          title="Có gì mới ở Lotus Golf"
          description="Thông báo, ưu đãi, giải đấu và ngày hội — cập nhật thường xuyên."
        />
        <div className="mb-6 flex flex-wrap gap-2">
          <Chip href="/thu-vien#tin-tuc" active={!kind}>
            Tất cả · {news.length}
          </Chip>
          {NEWS_TOPICS.map((t) => (
            <Chip
              key={t.slug}
              href={`/thu-vien?loai=${t.slug}#tin-tuc`}
              active={kind?.slug === t.slug}
            >
              {t.label} · {countIn(news, t.slug)}
            </Chip>
          ))}
        </div>
        <PostGrid posts={newsShown} empty="Chưa có tin trong mục này — hãy quay lại sau nhé!" />
      </Section>
    </>
  );
}

function Chip({
  href,
  active,
  children,
}: {
  href: string;
  active: boolean;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      scroll={false}
      aria-current={active ? 'true' : undefined}
      className={cn(
        'rounded-full border px-4 py-1.5 text-sm transition-colors',
        active
          ? 'border-[var(--color-accent)] bg-[var(--color-accent)] text-white'
          : 'border-[var(--color-border-strong)] bg-[var(--color-surface-raised)] hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]',
      )}
    >
      {children}
    </Link>
  );
}

function PostGrid({ posts, empty }: { posts: PostCard[]; empty: string }) {
  if (!posts.length) {
    return <EmptyState title="Chưa có bài viết" description={empty} icon={Flag} />;
  }
  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {posts.map((post) => (
        <Link
          key={post.slug}
          href={`/thu-vien/${post.slug}`}
          className="group flex flex-col overflow-hidden rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface-raised)] transition-shadow hover:shadow-[var(--shadow-lift)]"
        >
          <span className="block overflow-hidden">
            <span
              className="block aspect-[16/9] bg-cover bg-center transition-transform duration-300 group-hover:scale-[1.03]"
              style={{ backgroundImage: `url(${post.coverImage || MEDIA.hero.about})` }}
              aria-hidden
            />
          </span>
          <span className="flex flex-1 flex-col p-5">
            <span className="mb-2 flex items-center gap-2">
              {post.category ? (
                <Badge variant="accent" size="sm">
                  {post.category}
                </Badge>
              ) : null}
              {post.publishedAt ? (
                <span className="text-xs text-[var(--color-muted)]">
                  {fmtDate(post.publishedAt)}
                </span>
              ) : null}
            </span>
            <span className="text-lg leading-snug font-medium">{post.title}</span>
            {post.summary ? (
              <span className="mt-2 line-clamp-3 text-sm leading-relaxed text-[var(--color-muted)]">
                {post.summary}
              </span>
            ) : null}
            <span className="mt-auto inline-flex items-center gap-1.5 pt-4 text-sm font-medium text-[var(--color-accent)]">
              Đọc bài viết
              <ArrowRight
                className="size-4 transition-transform group-hover:translate-x-0.5"
                aria-hidden
              />
            </span>
          </span>
        </Link>
      ))}
    </div>
  );
}
