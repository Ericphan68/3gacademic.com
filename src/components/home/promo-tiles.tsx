import { ArrowUpRight } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

import { BLUR_DATA_URL } from '@/constants/media';
import { isUploadedImage, type PromoTile } from '@/data/home-banners';

/** 4 banner nhỏ dưới banner lớn — mỗi cái dẫn vào một bài viết hoặc trang. */
export function PromoTiles({ tiles }: { tiles: PromoTile[] }) {
  if (!tiles.length) return null;
  return (
    <div className="grid grid-cols-2 gap-3 md:gap-4 lg:grid-cols-4">
      {tiles.map((tile) => {
        // Không nhãn, không tiêu đề = poster đã thiết kế sẵn chữ → hiện trọn ảnh,
        // phần thừa hai bên lấp bằng chính ảnh đó làm mờ.
        const poster = !tile.title && !tile.label;
        const body = (
          <>
            {poster ? (
              <Image
                src={tile.image}
                alt=""
                fill
                sizes="(min-width: 1024px) 25vw, 50vw"
                unoptimized={isUploadedImage(tile.image)}
                className="scale-125 object-cover opacity-70 blur-xl"
                aria-hidden
              />
            ) : null}
            <Image
              src={tile.image}
              alt=""
              fill
              sizes="(min-width: 1024px) 25vw, 50vw"
              placeholder="blur"
              blurDataURL={BLUR_DATA_URL}
              unoptimized={isUploadedImage(tile.image)}
              className={
                poster
                  ? 'object-contain transition-transform duration-500 group-hover:scale-[1.03]'
                  : 'object-cover transition-transform duration-500 group-hover:scale-105'
              }
            />
            {tile.title || tile.label ? (
              <>
                <div
                  className="absolute inset-0 bg-gradient-to-t from-[var(--color-navy-950)]/85 via-[var(--color-navy-900)]/25 to-transparent"
                  aria-hidden
                />
                <div className="absolute inset-x-0 bottom-0 p-3 md:p-4">
                  {tile.label ? (
                    <p className="text-[11px] font-semibold tracking-widest text-[var(--color-champagne-300)] uppercase">
                      {tile.label}
                    </p>
                  ) : null}
                  {tile.title ? (
                    <p className="mt-1 text-sm leading-snug font-medium text-white md:text-base">
                      {tile.title}
                    </p>
                  ) : null}
                </div>
              </>
            ) : null}
            {tile.link ? (
              <ArrowUpRight
                className="absolute top-3 right-3 size-8 rounded-full bg-white/85 p-1.5 text-[var(--color-navy-800)] opacity-0 transition group-hover:opacity-100"
                aria-hidden
              />
            ) : null}
          </>
        );
        const className =
          'group relative block aspect-[4/3] overflow-hidden rounded-[var(--radius-lg)] bg-[var(--color-navy-900)] md:aspect-[16/10]';
        return tile.link ? (
          <Link
            key={tile.id}
            href={tile.link}
            className={className}
            aria-label={tile.title || tile.label || (tile.link.includes('khuyen-mai') ? 'Xem khuyến mãi' : 'Lotus Golf')}
          >
            {body}
          </Link>
        ) : (
          <div key={tile.id} className={className}>
            {body}
          </div>
        );
      })}
    </div>
  );
}
