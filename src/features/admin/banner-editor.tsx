'use client';

import { ArrowDown, ArrowUp, Plus, Save, Trash2 } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { toast } from 'sonner';

import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Field, Input, Label, Switch } from '@/components/ui/form-fields';
import { MEDIA } from '@/constants/media';
import { MAX_SLIDES, type HeroSlide, type HomeBanners, type PromoTile } from '@/data/home-banners';
import { generateId } from '@/lib/utils';

import { ImagePicker } from './image-picker';

interface LinkOption {
  label: string;
  href: string;
}

/** Ô link có gợi ý (datalist #banner-links render một lần trong BannerEditor). */
function LinkInput({
  id,
  value,
  onChange,
}: {
  id: string;
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <Input
      id={id}
      list="banner-links"
      value={value}
      placeholder="/khuyen-mai hoặc /thu-vien/ten-bai"
      onChange={(e) => onChange(e.target.value)}
    />
  );
}

function VisibleToggle({
  id,
  checked,
  onChange,
}: {
  id: string;
  checked: boolean;
  onChange: (v: boolean) => void;
}) {
  return (
    <div className="flex items-center gap-2">
      <Switch id={id} checked={checked} onCheckedChange={onChange} />
      <Label htmlFor={id} className="font-normal">
        Hiển thị
      </Label>
    </div>
  );
}

export function BannerEditor({ initial, links }: { initial: HomeBanners; links: LinkOption[] }) {
  const router = useRouter();
  const [banners, setBanners] = useState<HomeBanners>(initial);
  const [saving, setSaving] = useState(false);

  const setSlide = (id: string, patch: Partial<HeroSlide>) =>
    setBanners((b) => ({
      ...b,
      slides: b.slides.map((s) => (s.id === id ? { ...s, ...patch } : s)),
    }));
  const setTile = (id: string, patch: Partial<PromoTile>) =>
    setBanners((b) => ({
      ...b,
      tiles: b.tiles.map((t) => (t.id === id ? { ...t, ...patch } : t)),
    }));
  const moveSlide = (i: number, dir: -1 | 1) =>
    setBanners((b) => {
      const slides = [...b.slides];
      const j = i + dir;
      if (j < 0 || j >= slides.length) return b;
      [slides[i], slides[j]] = [slides[j]!, slides[i]!];
      return { ...b, slides };
    });

  const save = async () => {
    setSaving(true);
    const res = await fetch('/api/admin/home-banners', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(banners),
    });
    setSaving(false);
    if (!res.ok) {
      const body = (await res.json().catch(() => null)) as { error?: string } | null;
      toast.error('Lưu chưa thành công', { description: body?.error });
      return;
    }
    toast.success('Đã lưu', { description: 'Trang chủ đã cập nhật banner mới.' });
    router.refresh();
  };

  return (
    <div className="space-y-8 pb-24">
      <datalist id="banner-links">
        {links.map((l) => (
          <option key={l.href} value={l.href}>
            {l.label}
          </option>
        ))}
      </datalist>

      {/* Banner lớn */}
      <Card className="p-5 md:p-6">
        <div className="mb-2 flex items-center justify-between gap-3">
          <h2 className="text-xl">Banner lớn (trượt)</h2>
          <Button
            variant="outline"
            size="sm"
            disabled={banners.slides.length >= MAX_SLIDES}
            onClick={() =>
              setBanners((b) => ({
                ...b,
                slides: [
                  ...b.slides,
                  {
                    id: generateId('slide'),
                    image: b.slides[0]?.image ?? MEDIA.hero.home,
                    title: 'Tiêu đề banner',
                    subtitle: '',
                    buttonText: 'Xem ngay',
                    link: '/',
                    visible: false,
                  },
                ],
              }))
            }
          >
            <Plus aria-hidden />
            Thêm slide
          </Button>
        </div>
        <p className="mb-5 text-sm text-[var(--color-muted)]">
          Ảnh ngang, khuyến nghị 1920×730. Nếu ảnh đã thiết kế sẵn chữ, hãy{' '}
          <strong>để trống Tiêu đề</strong> — ảnh hiện trọn, cả banner bấm được và dẫn tới Link.
        </p>
        <div className="space-y-5">
          {banners.slides.map((s, i) => (
            <div
              key={s.id}
              className="grid gap-4 rounded-[var(--radius-md)] border border-[var(--color-border)] p-4 lg:grid-cols-[22rem_1fr]"
            >
              <ImagePicker
                id={`${s.id}-img`}
                value={s.image}
                shape="wide"
                onChange={(image) => setSlide(s.id, { image })}
              />
              <div className="grid gap-3 sm:grid-cols-2">
                <Field label="Tiêu đề" htmlFor={`${s.id}-title`} className="sm:col-span-2">
                  <Input
                    id={`${s.id}-title`}
                    value={s.title}
                    onChange={(e) => setSlide(s.id, { title: e.target.value })}
                  />
                </Field>
                <Field label="Dòng mô tả" htmlFor={`${s.id}-sub`} className="sm:col-span-2">
                  <Input
                    id={`${s.id}-sub`}
                    value={s.subtitle}
                    onChange={(e) => setSlide(s.id, { subtitle: e.target.value })}
                  />
                </Field>
                <Field label="Chữ trên nút" htmlFor={`${s.id}-btn`}>
                  <Input
                    id={`${s.id}-btn`}
                    value={s.buttonText}
                    onChange={(e) => setSlide(s.id, { buttonText: e.target.value })}
                  />
                </Field>
                <Field label="Link" htmlFor={`${s.id}-link`}>
                  <LinkInput
                    id={`${s.id}-link`}
                    value={s.link}
                    onChange={(link) => setSlide(s.id, { link })}
                  />
                </Field>
                <Field label="Tự ẩn sau ngày (tuỳ chọn)" htmlFor={`${s.id}-until`}>
                  <Input
                    id={`${s.id}-until`}
                    type="date"
                    value={s.until ?? ''}
                    onChange={(e) => setSlide(s.id, { until: e.target.value || undefined })}
                  />
                </Field>
                <div className="flex flex-wrap items-center gap-2 sm:col-span-2">
                  <VisibleToggle
                    id={`${s.id}-vis`}
                    checked={s.visible}
                    onChange={(visible) => setSlide(s.id, { visible })}
                  />
                  <span className="ml-auto text-xs text-[var(--color-muted)]">Thứ tự {i + 1}</span>
                  <Button
                    variant="ghost"
                    size="icon-sm"
                    aria-label="Đưa lên"
                    disabled={i === 0}
                    onClick={() => moveSlide(i, -1)}
                  >
                    <ArrowUp aria-hidden />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon-sm"
                    aria-label="Đưa xuống"
                    disabled={i === banners.slides.length - 1}
                    onClick={() => moveSlide(i, 1)}
                  >
                    <ArrowDown aria-hidden />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon-sm"
                    aria-label="Xoá slide"
                    className="text-[var(--color-danger)]"
                    onClick={() =>
                      setBanners((b) => ({ ...b, slides: b.slides.filter((x) => x.id !== s.id) }))
                    }
                  >
                    <Trash2 aria-hidden />
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* 4 banner nhỏ */}
      <Card className="p-5 md:p-6">
        <h2 className="mb-2 text-xl">4 banner nhỏ</h2>
        <p className="mb-5 text-sm text-[var(--color-muted)]">
          Mỗi banner dẫn tới một bài viết (Tin tức) hoặc một trang. Gõ “/thu-vien/” vào ô Link để
          chọn bài viết.
        </p>
        <div className="grid gap-5 md:grid-cols-2">
          {banners.tiles.map((t, i) => (
            <div
              key={t.id}
              className="space-y-3 rounded-[var(--radius-md)] border border-[var(--color-border)] p-4"
            >
              <p className="text-sm font-medium">Banner nhỏ {i + 1}</p>
              <ImagePicker
                id={`${t.id}-img`}
                value={t.image}
                onChange={(image) => setTile(t.id, { image })}
              />
              <div className="grid gap-3 sm:grid-cols-2">
                <Field label="Nhãn nhỏ" htmlFor={`${t.id}-label`}>
                  <Input
                    id={`${t.id}-label`}
                    value={t.label}
                    placeholder="Khuyến mãi"
                    onChange={(e) => setTile(t.id, { label: e.target.value })}
                  />
                </Field>
                <Field label="Tiêu đề" htmlFor={`${t.id}-title`}>
                  <Input
                    id={`${t.id}-title`}
                    value={t.title}
                    onChange={(e) => setTile(t.id, { title: e.target.value })}
                  />
                </Field>
                <Field label="Link" htmlFor={`${t.id}-link`} className="sm:col-span-2">
                  <LinkInput
                    id={`${t.id}-link`}
                    value={t.link}
                    onChange={(link) => setTile(t.id, { link })}
                  />
                </Field>
              </div>
              <VisibleToggle
                id={`${t.id}-vis`}
                checked={t.visible}
                onChange={(visible) => setTile(t.id, { visible })}
              />
            </div>
          ))}
        </div>
      </Card>

      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-[var(--color-border)] bg-[var(--color-background)]/95 backdrop-blur md:left-auto md:w-auto md:rounded-tl-[var(--radius-lg)] md:border-l">
        <div className="flex items-center justify-end gap-3 px-5 py-3">
          <span className="hidden text-sm text-[var(--color-muted)] sm:inline">
            Nhớ bấm Lưu sau khi sửa.
          </span>
          <Button variant="accent" onClick={save} loading={saving}>
            <Save aria-hidden />
            Lưu banner
          </Button>
        </div>
      </div>
    </div>
  );
}
