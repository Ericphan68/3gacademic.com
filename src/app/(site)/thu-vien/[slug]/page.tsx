import { ArrowLeft, CalendarDays, UserRound } from 'lucide-react';
import Link from 'next/link';
import { notFound } from 'next/navigation';

import { Section } from '@/components/common/section';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { MEDIA } from '@/constants/media';
import { JsonLd } from '@/components/common/json-ld';
import { articleJsonLd, buildMetadata } from '@/lib/seo';
import { getPublishedPost } from '@/server/services/postService';

export const dynamic = 'force-dynamic';

/** Ảnh stock (Pexels/Unsplash) để trong /images/minh-hoa/ → ghi "Ảnh minh họa", không để khách hiểu là ảnh chụp tại Lotus. */
const isIllustration = (src: string | null | undefined) => !!src?.startsWith('/images/minh-hoa/');

const fmtDate = (iso: string | null) => (iso ? new Date(iso).toLocaleDateString('vi-VN') : '');

const IMG_MD = /^!\[[^\]]*\]\((\S+?)\)$/; // ![alt](url)
const IMG_URL = /^(?:https?:\/\/\S+\.(?:png|jpe?g|webp|gif)|\/api\/media\/\S+)$/i;

/** Chữ trong đoạn: **in đậm** và [chữ](link). Link ngoài mở tab mới. */
function Inline({ text }: { text: string }) {
  const parts = text.split(/(\*\*[^*]+\*\*|\[[^\]]+\]\([^)\s]+\))/g);
  return (
    <>
      {parts.map((part, i) => {
        if (/^\*\*[^*]+\*\*$/.test(part)) {
          return (
            <strong key={i} className="font-semibold">
              {part.slice(2, -2)}
            </strong>
          );
        }
        const link = /^\[([^\]]+)\]\(([^)\s]+)\)$/.exec(part);
        if (link) {
          const [, label, href] = link;
          const cls = 'font-medium text-[var(--color-accent)] underline underline-offset-2';
          if (href!.startsWith('/')) {
            return (
              <Link key={i} href={href!} className={cls}>
                {label}
              </Link>
            );
          }
          if (/^https:\/\//.test(href!)) {
            return (
              <a key={i} href={href} target="_blank" rel="noopener noreferrer" className={cls}>
                {label}
              </a>
            );
          }
          return label;
        }
        return part;
      })}
    </>
  );
}

/** Render nội dung bài: dòng là ảnh -> hiển thị ảnh; còn lại -> đoạn văn. */
/** Bảng markdown: "| a | b |", dòng "|---|" ngăn hàng tiêu đề. */
function ArticleTable({ rows }: { rows: string[] }) {
  const cells = (row: string) =>
    row
      .trim()
      .replace(/^\||\|$/g, '')
      .split('|')
      .map((c) => c.trim());
  const isRule = (row: string) => /^\|?[\s:|-]+\|?$/.test(row.trim()) && row.includes('-');
  const ruleAt = rows.findIndex(isRule);
  const head = ruleAt > 0 ? rows.slice(0, ruleAt) : [];
  const body = rows.filter((row, i) => !isRule(row) && (ruleAt <= 0 || i > ruleAt));
  return (
    <div className="overflow-x-auto rounded-[var(--radius-lg)] border border-[var(--color-border)]">
      <table className="w-full border-collapse text-left text-[15px] leading-snug">
        {head.length ? (
          <thead className="bg-[var(--color-muted-surface)]">
            {head.map((row, r) => (
              <tr key={r}>
                {cells(row).map((c, k) => (
                  <th key={k} scope="col" className="px-4 py-3 font-semibold">
                    <Inline text={c} />
                  </th>
                ))}
              </tr>
            ))}
          </thead>
        ) : null}
        <tbody>
          {body.map((row, r) => (
            <tr key={r} className="border-t border-[var(--color-border)]">
              {cells(row).map((c, k) => (
                <td key={k} className="px-4 py-2.5">
                  <Inline text={c} />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function ArticleBody({ content }: { content: string }) {
  // Gom các dòng bảng liền nhau ("| ... |") thành một khối.
  const lines: (string | string[])[] = [];
  for (const raw of content.split('\n')) {
    const last = lines[lines.length - 1];
    if (raw.trim().startsWith('|')) {
      if (Array.isArray(last)) last.push(raw);
      else lines.push([raw]);
    } else lines.push(raw);
  }
  return (
    <div className="space-y-5 text-[17px] leading-[1.8] text-[var(--color-foreground)]">
      {lines.map((raw, i) => {
        if (Array.isArray(raw)) return <ArticleTable key={i} rows={raw} />;
        const line = raw.trim();
        if (!line) return null;
        const md = IMG_MD.exec(line);
        const src = md ? md[1] : IMG_URL.test(line) ? line : null;
        if (src) {
          return (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              key={i}
              src={src}
              alt={md?.[0]?.replace(/^!\[|\].*$/g, '') || 'Ảnh bài viết'}
              className="mx-auto w-full rounded-[var(--radius-lg)] border border-[var(--color-border)]"
            />
          );
        }
        // "## Tiêu đề nhỏ" và "- gạch đầu dòng" (bài mẫu dùng hai kiểu này).
        if (line.startsWith('## ')) {
          return (
            <h2 key={i} className="pt-4 text-2xl leading-snug">
              <Inline text={line.slice(3)} />
            </h2>
          );
        }
        if (line.startsWith('### ')) {
          return (
            <h3 key={i} className="pt-2 text-xl leading-snug">
              <Inline text={line.slice(4)} />
            </h3>
          );
        }
        if (line.startsWith('- ')) {
          return (
            <p key={i} className="relative mt-2! pl-6">
              <span
                className="absolute top-[0.8em] left-1.5 size-1.5 rounded-full bg-[var(--color-accent)]"
                aria-hidden
              />
              <Inline text={line.slice(2)} />
            </p>
          );
        }
        const numbered = /^(\d{1,2})\.\s+(.*)$/.exec(line);
        if (numbered) {
          return (
            <p key={i} className="relative mt-2! pl-8">
              <span
                className="absolute top-0 left-0 font-semibold text-[var(--color-accent)] tabular-nums"
                aria-hidden
              >
                {numbered[1]}.
              </span>
              <Inline text={numbered[2]!} />
            </p>
          );
        }
        return (
          <p key={i} className="whitespace-pre-line">
            <Inline text={raw} />
          </p>
        );
      })}
    </div>
  );
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = await getPublishedPost(slug);
  if (!post) {
    return buildMetadata({
      title: 'Bài viết',
      description: 'Khám phá & tin tức — Lotus Golf',
      path: `/thu-vien/${slug}`,
    });
  }
  return buildMetadata({
    title: post.title,
    description: post.summary ?? post.title,
    path: `/thu-vien/${slug}`,
    image: post.coverImage ?? MEDIA.hero.about,
    type: 'article',
  });
}

export default async function PostDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = await getPublishedPost(slug);
  if (!post) notFound();

  return (
    <>
      <JsonLd data={articleJsonLd(post)} />
      <article>
        {/* Ảnh bìa + tiêu đề */}
        <div
          className="relative flex min-h-[18rem] items-end bg-cover bg-center md:min-h-[24rem]"
          style={{ backgroundImage: `url(${post.coverImage || MEDIA.hero.about})` }}
        >
          {isIllustration(post.coverImage) ? (
            <span className="absolute right-3 bottom-2 rounded bg-black/45 px-2 py-0.5 text-[11px] text-white/90">
              Ảnh minh họa
            </span>
          ) : null}
          <div className="container-lotus relative py-10 md:py-14">
            {post.category ? (
              <Badge variant="gold" size="sm" className="mb-3">
                {post.category}
              </Badge>
            ) : null}
            <h1 className="on-photo max-w-3xl text-3xl text-white md:text-4xl lg:text-5xl">
              {post.title}
            </h1>
            <div className="on-photo mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm font-medium text-white">
              {post.author ? (
                <span className="inline-flex items-center gap-1.5">
                  <UserRound className="size-4" aria-hidden />
                  {post.author}
                </span>
              ) : null}
              {post.publishedAt ? (
                <span className="inline-flex items-center gap-1.5">
                  <CalendarDays className="size-4" aria-hidden />
                  {fmtDate(post.publishedAt)}
                </span>
              ) : null}
            </div>
          </div>
        </div>

        <Section>
          <div className="mx-auto max-w-3xl">
            {post.summary ? (
              <p className="mb-6 border-l-2 border-[var(--color-accent)] pl-4 text-lg leading-relaxed text-[var(--color-muted)]">
                {post.summary}
              </p>
            ) : null}

            <ArticleBody content={post.content} />

            <div className="mt-10 border-t border-[var(--color-border)] pt-6">
              <Button asChild variant="outline">
                <Link href="/thu-vien">
                  <ArrowLeft aria-hidden />
                  Về Khám phá & tin tức
                </Link>
              </Button>
            </div>
          </div>
        </Section>
      </article>
    </>
  );
}
