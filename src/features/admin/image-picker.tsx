'use client';

import { ImagePlus, X } from 'lucide-react';
import { useState } from 'react';
import { toast } from 'sonner';

import { uploadAdminImage } from '@/lib/image-upload';
import { cn } from '@/lib/utils';

type Shape = 'wide' | 'landscape' | 'square';

const SHAPE: Record<Shape, { box: string; upload: { maxDim: number; targetBytes?: number } }> = {
  // Banner lớn: cạnh dài tới 1920px, cố gắng dưới ~350KB.
  wide: { box: 'aspect-[21/8]', upload: { maxDim: 1920, targetBytes: 350 * 1024 } },
  landscape: { box: 'aspect-[16/10]', upload: { maxDim: 1000 } },
  // Ảnh món ăn: vuông, nhỏ gọn.
  square: { box: 'aspect-square w-24', upload: { maxDim: 800, targetBytes: 150 * 1024 } },
};

/** Ô ảnh: xem trước + nút tải ảnh mới (nén trước khi gửi). `onRemove` → hiện nút xoá ảnh. */
export function ImagePicker({
  id,
  value,
  onChange,
  onRemove,
  shape = 'landscape',
}: {
  id: string;
  value?: string;
  onChange: (url: string) => void;
  onRemove?: () => void;
  shape?: Shape;
}) {
  const [busy, setBusy] = useState(false);
  const compact = shape === 'square';
  return (
    <div className={cn('space-y-2', compact && 'w-24 shrink-0')}>
      <div
        className={cn(
          'relative overflow-hidden rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-muted-surface)]',
          SHAPE[shape].box,
        )}
      >
        {value ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={value} alt="" className="size-full object-cover" />
        ) : compact ? (
          <span className="absolute inset-0 grid place-items-center text-xs text-[var(--color-muted)]">
            Chưa có ảnh
          </span>
        ) : null}
        {value && onRemove ? (
          <button
            type="button"
            onClick={onRemove}
            aria-label="Xoá ảnh"
            className="absolute top-1 right-1 grid size-6 cursor-pointer place-items-center rounded-full bg-black/60 text-white hover:bg-black/80"
          >
            <X className="size-3.5" aria-hidden />
          </button>
        ) : null}
      </div>
      <label
        htmlFor={id}
        className={cn(
          'inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[var(--color-border-strong)] hover:border-[var(--color-accent)]',
          compact ? 'h-8 w-full justify-center px-2 text-xs' : 'h-9 gap-2 px-3 text-sm',
        )}
      >
        <ImagePlus className="size-4" aria-hidden />
        {busy ? 'Đang tải…' : value ? 'Đổi ảnh' : 'Thêm ảnh'}
      </label>
      <input
        id={id}
        type="file"
        accept="image/png,image/jpeg,image/webp"
        className="sr-only"
        disabled={busy}
        onChange={async (e) => {
          const file = e.target.files?.[0];
          e.target.value = '';
          if (!file) return;
          setBusy(true);
          try {
            onChange(await uploadAdminImage(file, SHAPE[shape].upload));
            toast.success('Đã tải ảnh — nhớ bấm Lưu.');
          } catch (err) {
            toast.error(err instanceof Error ? err.message : 'Tải ảnh thất bại.');
          } finally {
            setBusy(false);
          }
        }}
      />
    </div>
  );
}
