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
}) {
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
