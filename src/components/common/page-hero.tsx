import Image from 'next/image';
import * as React from 'react';

import { Breadcrumbs } from './breadcrumbs';

import { BLUR_DATA_URL } from '@/constants/media';
import { cn } from '@/lib/utils';
import type { SiteLang } from '@/lib/i18n/site';
import type { BreadcrumbItem } from '@/types';

/** Hero dùng chung cho các trang con: ảnh nền giữ nguyên màu (không lớp phủ) + breadcrumb. */
export function PageHero({
  eyebrow,
  title,
  description,
  image,
  breadcrumbs,
  actions,
  align = 'left',
  size = 'md',
  children,
  lang = 'vi',
  banner,
  bannerTextHidden = false,
}: {
  lang?: SiteLang;
  eyebrow?: string;
  title: string;
  description?: string;
  image: string;
  breadcrumbs: BreadcrumbItem[];
  actions?: React.ReactNode;
  align?: 'left' | 'center';
  size?: 'sm' | 'md' | 'lg';
  children?: React.ReactNode;
  /**
   * Banner đã thiết kế sẵn chữ (logo, khẩu hiệu…): hiện trọn chiều ngang theo đúng tỉ lệ ảnh,
   * không chồng chữ lên. Tiêu đề, mô tả và nút chuyển xuống ngay dưới banner.
   */
  /** `position`: phần ảnh giữ lại khi khung cắt bớt, ví dụ 'object-bottom'. */
  banner?: { src: string; width: number; height: number; alt: string; position?: string };
  /**
   * Banner đã có đủ tiêu đề và khẩu hiệu: chỉ giữ đường dẫn (breadcrumb), tiêu đề h1 ẩn
   * cho Google và trình đọc màn hình. Trang tự đặt nội dung ngay dưới banner.
   */
  bannerTextHidden?: boolean;
}) {
  if (banner) {
    return (
      <section>
        <div
          className="relative w-full overflow-hidden lg:max-h-[42rem]"
          style={{ aspectRatio: `${banner.width} / ${banner.height}` }}
        >
          <Image
            src={banner.src}
            alt={banner.alt}
            fill
            priority
            sizes="100vw"
            placeholder="blur"
            blurDataURL={BLUR_DATA_URL}
            className={cn('object-cover', banner.position)}
          />
        </div>
        {bannerTextHidden ? (
          <div className="container-lotus pt-5">
            <Breadcrumbs items={breadcrumbs} lang={lang} />
            <h1 className="sr-only">{title}</h1>
          </div>
        ) : (
          <div className="container-lotus py-8 md:py-10">
            <div className={cn('max-w-3xl', align === 'center' && 'mx-auto text-center')}>
              <Breadcrumbs items={breadcrumbs} className="mb-4" lang={lang} />
              {eyebrow ? <p className="eyebrow mb-2 text-[13px] font-bold">{eyebrow}</p> : null}
              <h1 className="text-3xl md:text-4xl lg:text-5xl">{title}</h1>
              {description ? (
                <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-[var(--color-muted)] md:text-lg">
                  {description}
                </p>
              ) : null}
              {actions ? (
                <div
                  className={cn(
                    'mt-6 flex flex-wrap gap-3',
                    align === 'center' && 'justify-center',
                  )}
                >
                  {actions}
                </div>
              ) : null}
              {children}
            </div>
          </div>
        )}
      </section>
    );
  }

  const heightClass = {
    sm: 'min-h-[15rem] py-14 md:min-h-[18rem]',
    md: 'min-h-[19rem] py-16 md:min-h-[24rem] md:py-20',
    lg: 'min-h-[24rem] py-20 md:min-h-[30rem] md:py-24',
  }[size];

  return (
    <section className={cn('relative isolate flex items-end overflow-hidden', heightClass)}>
      <Image
        src={image}
        alt=""
        fill
        priority
        sizes="100vw"
        placeholder="blur"
        blurDataURL={BLUR_DATA_URL}
        className="object-cover"
      />
      <div className="container-lotus relative">
        <div className={cn('max-w-3xl', align === 'center' && 'mx-auto text-center')}>
          <Breadcrumbs
            items={breadcrumbs}
            inverse
            className="on-photo mb-6 font-medium"
            lang={lang}
          />
          {eyebrow ? (
            <p className="eyebrow on-photo mb-3 text-[13px] font-bold text-white">{eyebrow}</p>
          ) : null}
          <h1 className="on-photo text-4xl text-white md:text-5xl lg:text-[3.5rem]">{title}</h1>
          {description ? (
            <p className="on-photo mt-4 max-w-2xl text-[15px] leading-relaxed font-medium text-white md:text-lg">
              {description}
            </p>
          ) : null}
          {actions ? (
            <div
              className={cn('mt-8 flex flex-wrap gap-3', align === 'center' && 'justify-center')}
            >
              {actions}
            </div>
          ) : null}
          {children}
        </div>
      </div>
    </section>
  );
}
