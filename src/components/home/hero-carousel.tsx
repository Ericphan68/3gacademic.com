'use client';

import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { useCallback, useEffect, useRef, useState } from 'react';

import { BLUR_DATA_URL } from '@/constants/media';
import { isUploadedImage, type HeroSlide } from '@/data/home-banners';
import { cn } from '@/lib/utils';
import type { SiteLang } from '@/lib/i18n/site';

const AUTOPLAY_MS = 5500;

/**
 * Banner lớn trang chủ: trượt tự động, có mũi tên, chấm chuyển slide,
 * vuốt trên điện thoại và phím ←/→. Dừng khi rê chuột/focus và khi người
 * dùng bật "giảm chuyển động".
 */
const LABELS = {
  vi: {
    region: 'Banner nổi bật',
    prev: 'Banner trước',
    next: 'Banner tiếp theo',
    go: 'Xem banner',
  },
  en: {
    region: 'Featured banners',
    prev: 'Previous banner',
    next: 'Next banner',
    go: 'Show banner',
  },
  ko: { region: '주요 배너', prev: '이전 배너', next: '다음 배너', go: '배너 보기' },
};

export function HeroCarousel({ slides, lang = 'vi' }: { slides: HeroSlide[]; lang?: SiteLang }) {
  const L = LABELS[lang];
  const count = slides.length;
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);

  const go = useCallback((next: number) => setIndex(((next % count) + count) % count), [count]);

  useEffect(() => {
    if (count < 2 || paused) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = window.setTimeout(() => go(index + 1), AUTOPLAY_MS);
    return () => window.clearTimeout(timer);
  }, [index, paused, count, go]);

  if (!count) return null;

  return (
    <section
      aria-roledescription="carousel"
      aria-label={L.region}
      /* overflow-clip (không phải hidden): chặn trình duyệt tự cuộn ngang khi focus vào nút/link của slide khác */
      className="relative overflow-clip bg-[var(--color-navy-900)]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
      onKeyDown={(e) => {
        if (e.key === 'ArrowLeft') go(index - 1);
        if (e.key === 'ArrowRight') go(index + 1);
      }}
      onTouchStart={(e) => {
        touchStartX.current = e.touches[0]?.clientX ?? null;
      }}
      onTouchEnd={(e) => {
        const start = touchStartX.current;
        const end = e.changedTouches[0]?.clientX;
        touchStartX.current = null;
        if (start == null || end == null || Math.abs(end - start) < 40) return;
        go(end < start ? index + 1 : index - 1);
      }}
    >
      <div
        className="flex transition-transform duration-700 ease-[var(--ease-out-soft)] motion-reduce:transition-none"
        style={{ transform: `translateX(-${index * 100}%)` }}
      >
        {slides.map((slide, i) => (
          <Slide
            key={slide.id}
            slide={slide}
            active={i === index}
            priority={i === 0}
            position={`${i + 1}/${count}`}
          />
        ))}
      </div>

      {count > 1 ? (
        <>
          <button
            type="button"
            aria-label={L.prev}
            onClick={() => go(index - 1)}
            className="absolute top-1/2 left-3 hidden size-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white/85 text-[var(--color-navy-800)] shadow-md transition hover:bg-white sm:flex"
          >
            <ChevronLeft className="size-5" aria-hidden />
          </button>
          <button
            type="button"
            aria-label={L.next}
            onClick={() => go(index + 1)}
            className="absolute top-1/2 right-3 hidden size-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white/85 text-[var(--color-navy-800)] shadow-md transition hover:bg-white sm:flex"
          >
            <ChevronRight className="size-5" aria-hidden />
          </button>
          <div className="absolute inset-x-0 bottom-4 flex justify-center gap-2">
            {slides.map((slide, i) => (
              <button
                key={slide.id}
                type="button"
                aria-label={`${L.go} ${i + 1}`}
                aria-current={i === index ? 'true' : undefined}
                onClick={() => go(i)}
                className={cn(
                  'h-2.5 cursor-pointer rounded-full transition-all',
                  i === index ? 'w-7 bg-white' : 'w-2.5 bg-white/55 hover:bg-white/80',
                )}
              />
            ))}
          </div>
        </>
      ) : null}
    </section>
  );
}

function Slide({
  slide,
  active,
  priority,
  position,
}: {
  slide: HeroSlide;
  active: boolean;
  priority: boolean;
  position: string;
}) {
  const hasText = Boolean(slide.title);
  const image = (
    <>
      {/* Poster có sẵn chữ: hiện trọn ảnh, hai bên lấp bằng chính ảnh đó làm mờ. */}
      {hasText ? null : (
        <Image
          src={slide.image}
          alt=""
          fill
          sizes="50vw"
          unoptimized={isUploadedImage(slide.image)}
          className="scale-110 object-cover opacity-60 blur-2xl"
          aria-hidden
        />
      )}
      <Image
        src={slide.image}
        alt={hasText ? '' : slide.subtitle || 'Banner Lotus Golf'}
        fill
        priority={priority}
        sizes="100vw"
        placeholder={hasText ? 'blur' : 'empty'}
        blurDataURL={hasText ? BLUR_DATA_URL : undefined}
        unoptimized={isUploadedImage(slide.image)}
        className={hasText ? 'object-cover' : 'object-contain'}
      />
    </>
  );

  return (
    <div
      role="group"
      aria-roledescription="slide"
      aria-label={position}
      aria-hidden={!active}
      inert={!active}
      className="relative aspect-[4/3] w-full shrink-0 overflow-hidden sm:aspect-[16/7] lg:aspect-[21/8] lg:max-h-[42rem]"
    >
      {hasText ? (
        <>
          {image}
          <div className="absolute inset-0 flex items-center">
            {/* Chữ canh theo khung trang; lùi thêm từ sm trở lên để không đè lên nút mũi tên. */}
            <div className="container-lotus">
              <div className="max-w-xl pb-8 sm:pl-10">
                <h2 className="on-photo text-3xl leading-tight text-white sm:text-4xl lg:text-5xl">
                  {slide.title}
                </h2>
                {slide.subtitle ? (
                  <p className="on-photo mt-3 text-sm leading-relaxed font-medium text-white sm:text-base md:text-lg">
                    {slide.subtitle}
                  </p>
                ) : null}
                {slide.buttonText && slide.link ? (
                  <Link
                    href={slide.link}
                    className="mt-6 inline-flex h-12 items-center gap-2 rounded-full bg-[var(--color-champagne-300)] px-6 text-sm font-semibold text-[var(--color-navy-800)] transition hover:bg-[var(--color-champagne-400)]"
                  >
                    {slide.buttonText}
                    <ArrowRight className="size-4" aria-hidden />
                  </Link>
                ) : null}
              </div>
            </div>
          </div>
        </>
      ) : slide.link ? (
        <Link
          href={slide.link}
          className="absolute inset-0"
          aria-label={slide.subtitle || slide.title || 'Lotus Golf'}
        >
          {image}
        </Link>
      ) : (
        image
      )}
    </div>
  );
}
