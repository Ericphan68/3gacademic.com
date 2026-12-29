'use client';

import { Plus, Save, Trash2 } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { toast } from 'sonner';

import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Field, Input, Label, Switch, Textarea } from '@/components/ui/form-fields';
import type { Catalog, MenuItem, Promo, ServiceGroup, ServiceItem } from '@/data/catalog';
import { generateId } from '@/lib/utils';

import { ImagePicker } from './image-picker';

const GROUP_LABEL: Record<ServiceGroup, string> = {
  play: 'Chơi golf',
  member: 'Hội viên (mua tại quầy)',
  lesson: 'Học golf',
};

/** Ô nhập số tiền (đồng). */
function MoneyInput({
  id,
  value,
  onChange,
}: {
  id: string;
  value: number;
  onChange: (v: number) => void;
}) {
  return (
    <Input
      id={id}
      type="number"
      inputMode="numeric"
      min={0}
      step={1000}
      value={Number.isFinite(value) ? value : 0}
      onChange={(e) => onChange(Math.max(0, Math.round(Number(e.target.value) || 0)))}
    />
  );
}

function Toggle({
  id,
  label,
  checked,
  onChange,
}: {
  id: string;
  label: string;
  checked: boolean;
  onChange: (v: boolean) => void;
}) {
  return (
    <div className="flex items-center gap-2">
      <Switch id={id} checked={checked} onCheckedChange={onChange} />
      <Label htmlFor={id} className="font-normal">
        {label}
      </Label>
    </div>
  );
}

export function CatalogEditor({ initial }: { initial: Catalog }) {
  const router = useRouter();
  const [catalog, setCatalog] = useState<Catalog>(initial);
  const [saving, setSaving] = useState(false);

  const setService = (id: string, patch: Partial<ServiceItem>) =>
    setCatalog((c) => ({
      ...c,
      services: c.services.map((s) => (s.id === id ? { ...s, ...patch } : s)),
    }));
  const setPromo = (id: string, patch: Partial<Promo>) =>
    setCatalog((c) => ({
      ...c,
      promos: c.promos.map((p) => (p.id === id ? { ...p, ...patch } : p)),
    }));

  const save = async () => {
    setSaving(true);
    const res = await fetch('/api/admin/catalog', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(catalog),
    });
    setSaving(false);
    if (!res.ok) {
      const body = (await res.json().catch(() => null)) as { error?: string } | null;
      toast.error('Lưu chưa thành công', { description: body?.error });
      return;
    }
    toast.success('Đã lưu', {
      description: 'Giá, thực đơn và khuyến mãi đã cập nhật trên website.',
    });
    router.refresh();
  };

  return (
    <div className="space-y-8 pb-24">
      {/* Gói dịch vụ */}
      {(['play', 'member', 'lesson'] as ServiceGroup[]).map((group) => (
        <Card key={group} className="p-5 md:p-6">
          <div className="mb-4 flex items-center justify-between gap-3">
            <h2 className="text-xl">Gói {GROUP_LABEL[group].toLowerCase()}</h2>
            <Button
              variant="outline"
              size="sm"
              onClick={() =>
                setCatalog((c) => ({
                  ...c,
                  services: [
                    ...c.services,
                    {
                      id: generateId('dv'),
                      group,
                      name: 'Gói mới',
                      price: 0,
                      unit: 'người',
                      description: '',
                      visible: false,
                    },
                  ],
                }))
              }
            >
              <Plus aria-hidden />
              Thêm gói
            </Button>
          </div>
          <div className="space-y-4">
            {catalog.services
              .filter((s) => s.group === group)
              .map((s) => (
                <div
                  key={s.id}
                  className="grid gap-3 rounded-[var(--radius-md)] border border-[var(--color-border)] p-4 md:grid-cols-6"
                >
                  <Field label="Tên gói" htmlFor={`${s.id}-name`} className="md:col-span-2">
                    <Input
                      id={`${s.id}-name`}
                      value={s.name}
                      onChange={(e) => setService(s.id, { name: e.target.value })}
                    />
                  </Field>
                  <Field label="Giá (đ) — 0 = Liên hệ" htmlFor={`${s.id}-price`}>
                    <MoneyInput
                      id={`${s.id}-price`}
                      value={s.price}
                      onChange={(price) => setService(s.id, { price })}
                    />
                  </Field>
                  <Field label="Đơn vị" htmlFor={`${s.id}-unit`}>
                    <Input
                      id={`${s.id}-unit`}
                      value={s.unit}
                      onChange={(e) => setService(s.id, { unit: e.target.value })}
                    />
                  </Field>
                  <Field label="Thời lượng" htmlFor={`${s.id}-dur`} className="md:col-span-2">
                    <Input
                      id={`${s.id}-dur`}
                      value={s.duration ?? ''}
                      placeholder="Ví dụ: 2 – 2,5 giờ"
                      onChange={(e) => setService(s.id, { duration: e.target.value || undefined })}
                    />
                  </Field>
                  <Field
                    label="Mô tả"
                    htmlFor={`${s.id}-desc`}
                    className={group === 'member' ? 'md:col-span-6' : 'md:col-span-5'}
                  >
                    <Textarea
                      id={`${s.id}-desc`}
                      rows={2}
                      value={s.description}
                      onChange={(e) => setService(s.id, { description: e.target.value })}
                    />
                  </Field>
                  {group === 'member' ? null : (
                    <Field
                      label="Ưu đãi nhóm"
                      htmlFor={`${s.id}-free`}
                      helper="Đi bao nhiêu người thì miễn 1. Trống = không có."
                    >
                      <Input
                        id={`${s.id}-free`}
                        type="number"
                        inputMode="numeric"
                        min={2}
                        max={30}
                        value={s.freeEvery ?? ''}
                        placeholder="Ví dụ: 4"
                        onChange={(e) => {
                          const n = Math.round(Number(e.target.value));
                          setService(s.id, { freeEvery: n >= 2 && n <= 30 ? n : undefined });
                        }}
                      />
                    </Field>
                  )}
                  <div className="flex flex-wrap items-center gap-5 md:col-span-6">
                    <Toggle
                      id={`${s.id}-vis`}
                      label="Hiển thị"
                      checked={s.visible}
                      onChange={(visible) => setService(s.id, { visible })}
                    />
                    <Toggle
                      id={`${s.id}-feat`}
                      label="Nổi bật"
                      checked={Boolean(s.featured)}
                      onChange={(featured) => setService(s.id, { featured })}
                    />
                    <Button
                      variant="ghost"
                      size="sm"
                      className="ml-auto text-[var(--color-danger)]"
                      onClick={() =>
                        setCatalog((c) => ({
                          ...c,
                          services: c.services.filter((x) => x.id !== s.id),
                        }))
                      }
                    >
                      <Trash2 aria-hidden />
                      Xoá
                    </Button>
                  </div>
                </div>
              ))}
          </div>
        </Card>
      ))}

      {/* Thuê gậy */}
      <Card className="p-5 md:p-6">
        <h2 className="mb-4 text-xl">Thuê gậy</h2>
        <div className="grid gap-3 md:grid-cols-4">
          <Field label="Giá (đ)" htmlFor="club-price">
            <MoneyInput
              id="club-price"
              value={catalog.clubRental.price}
              onChange={(price) =>
                setCatalog((c) => ({ ...c, clubRental: { ...c.clubRental, price } }))
              }
            />
          </Field>
          <Field label="Đơn vị" htmlFor="club-unit">
            <Input
              id="club-unit"
              value={catalog.clubRental.unit}
              onChange={(e) =>
                setCatalog((c) => ({ ...c, clubRental: { ...c.clubRental, unit: e.target.value } }))
              }
            />
          </Field>
          <Field label="Mô tả" htmlFor="club-desc" className="md:col-span-2">
            <Input
              id="club-desc"
              value={catalog.clubRental.description}
              onChange={(e) =>
                setCatalog((c) => ({
                  ...c,
                  clubRental: { ...c.clubRental, description: e.target.value },
                }))
              }
            />
          </Field>
          <Toggle
            id="club-vis"
            label="Hiển thị"
            checked={catalog.clubRental.visible}
            onChange={(visible) =>
              setCatalog((c) => ({ ...c, clubRental: { ...c.clubRental, visible } }))
            }
          />
        </div>
      </Card>

      {/* Cà phê & Nhà hàng — cùng một kiểu thực đơn */}
      <MenuBlockEditor
        title="Cà phê"
        prefix="cafe"
        introLabel="Giới thiệu quán cà phê"
        block={catalog.cafe}
        onChange={(cafe) => setCatalog((c) => ({ ...c, cafe }))}
      />
      <MenuBlockEditor
        title="Nhà hàng"
        prefix="rest"
        introLabel="Giới thiệu nhà hàng"
        block={catalog.restaurant}
        onChange={(restaurant) => setCatalog((c) => ({ ...c, restaurant }))}
      />

      {/* Khuyến mãi */}
      <Card className="p-5 md:p-6">
        <div className="mb-4 flex items-center justify-between gap-3">
          <h2 className="text-xl">Khuyến mãi</h2>
          <Button
            variant="outline"
            size="sm"
            onClick={() =>
              setCatalog((c) => ({
                ...c,
                promos: [
                  ...c.promos,
                  {
                    id: generateId('km'),
                    title: 'Khuyến mãi mới',
                    description: '',
                    period: '',
                    visible: false,
                  },
                ],
              }))
            }
          >
            <Plus aria-hidden />
            Thêm khuyến mãi
          </Button>
        </div>
        <div className="space-y-3">
          {catalog.promos.length === 0 ? (
            <p className="text-sm text-[var(--color-muted)]">
              Chưa có khuyến mãi. Trang Khuyến mãi sẽ báo &quot;chưa có chương trình&quot;.
            </p>
          ) : null}
          {catalog.promos.map((p) => (
            <div
              key={p.id}
              className="flex gap-3 rounded-[var(--radius-md)] border border-[var(--color-border)] p-3"
            >
              <ImagePicker
                id={`${p.id}-img`}
                shape="square"
                value={p.image}
                onChange={(image) => setPromo(p.id, { image })}
                onRemove={() => setPromo(p.id, { image: undefined })}
              />
              <div className="grid min-w-0 flex-1 gap-3 md:grid-cols-[2fr_3fr_2fr_auto] md:items-end">
                <Field label="Tiêu đề" htmlFor={`${p.id}-title`}>
                  <Input
                    id={`${p.id}-title`}
                    value={p.title}
                    onChange={(e) => setPromo(p.id, { title: e.target.value })}
                  />
                </Field>
                <Field label="Nội dung" htmlFor={`${p.id}-desc`}>
                  <Input
                    id={`${p.id}-desc`}
                    value={p.description}
                    onChange={(e) => setPromo(p.id, { description: e.target.value })}
                  />
                </Field>
                <Field label="Thời gian áp dụng" htmlFor={`${p.id}-period`}>
                  <Input
                    id={`${p.id}-period`}
                    value={p.period}
                    onChange={(e) => setPromo(p.id, { period: e.target.value })}
                  />
                </Field>
                <Field label="Link nút (tuỳ chọn)" htmlFor={`${p.id}-link`}>
                  <Input
                    id={`${p.id}-link`}
                    value={p.link ?? ''}
                    placeholder="/dat-lich hoặc tel:0917999148"
                    onChange={(e) => setPromo(p.id, { link: e.target.value || undefined })}
                  />
                </Field>
                <Field label="Tự ẩn sau ngày (tuỳ chọn)" htmlFor={`${p.id}-until`}>
                  <Input
                    id={`${p.id}-until`}
                    type="date"
                    value={p.until ?? ''}
                    onChange={(e) => setPromo(p.id, { until: e.target.value || undefined })}
                  />
                </Field>
                <div className="flex items-center gap-3 pb-2">
                  <Toggle
                    id={`${p.id}-vis`}
                    label="Hiện"
                    checked={p.visible}
                    onChange={(visible) => setPromo(p.id, { visible })}
                  />
                  <Button
                    variant="ghost"
                    size="icon-sm"
                    aria-label={`Xoá ${p.title}`}
                    className="text-[var(--color-danger)]"
                    onClick={() =>
                      setCatalog((c) => ({ ...c, promos: c.promos.filter((x) => x.id !== p.id) }))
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

      {/* Thanh lưu cố định */}
      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-[var(--color-border)] bg-[var(--color-background)]/95 backdrop-blur md:left-auto md:w-auto md:rounded-tl-[var(--radius-lg)] md:border-l">
        <div className="flex items-center justify-end gap-3 px-5 py-3">
          <span className="hidden text-sm text-[var(--color-muted)] sm:inline">
            Nhớ bấm Lưu sau khi sửa.
          </span>
          <Button variant="accent" onClick={save} loading={saving}>
            <Save aria-hidden />
            Lưu tất cả
          </Button>
        </div>
      </div>
    </div>
  );
}

type MenuBlock = Catalog['restaurant'];

/** Sửa một thực đơn (giới thiệu + danh sách món). Dùng cho Cà phê và Nhà hàng. */
function MenuBlockEditor({
  title,
  prefix,
  introLabel,
  block,
  onChange,
}: {
  title: string;
  prefix: string;
  introLabel: string;
  block: MenuBlock;
  onChange: (block: MenuBlock) => void;
}) {
  const setItem = (id: string, patch: Partial<MenuItem>) =>
    onChange({ ...block, menu: block.menu.map((m) => (m.id === id ? { ...m, ...patch } : m)) });

  return (
    <Card className="p-5 md:p-6">
      <div className="mb-4 flex items-center justify-between gap-3">
        <h2 className="text-xl">{title}</h2>
        <Button
          variant="outline"
          size="sm"
          onClick={() =>
            onChange({
              ...block,
              menu: [
                ...block.menu,
                {
                  id: generateId('mon'),
                  name: 'Món mới',
                  category: block.menu[0]?.category ?? 'Khác',
                  price: 0,
                  description: '',
                  visible: false,
                },
              ],
            })
          }
        >
          <Plus aria-hidden />
          Thêm món
        </Button>
      </div>
      <Field label={introLabel} htmlFor={`${prefix}-intro`}>
        <Textarea
          id={`${prefix}-intro`}
          rows={2}
          value={block.intro}
          onChange={(e) => onChange({ ...block, intro: e.target.value })}
        />
      </Field>
      <div className="mt-4 space-y-3">
        {block.menu.map((m) => (
          <div
            key={m.id}
            className="flex gap-3 rounded-[var(--radius-md)] border border-[var(--color-border)] p-3"
          >
            <ImagePicker
              id={`${prefix}-${m.id}-img`}
              shape="square"
              value={m.image}
              onChange={(image) => setItem(m.id, { image })}
              onRemove={() => setItem(m.id, { image: undefined })}
            />
            <div className="grid min-w-0 flex-1 gap-3 md:grid-cols-3 md:items-end lg:grid-cols-[2fr_1.2fr_1fr_1.3fr_1fr_2.5fr_auto]">
              <Field label="Tên món" htmlFor={`${prefix}-${m.id}-name`}>
                <Input
                  id={`${prefix}-${m.id}-name`}
                  value={m.name}
                  onChange={(e) => setItem(m.id, { name: e.target.value })}
                />
              </Field>
              <Field label="Danh mục" htmlFor={`${prefix}-${m.id}-cat`}>
                <Input
                  id={`${prefix}-${m.id}-cat`}
                  value={m.category}
                  onChange={(e) => setItem(m.id, { category: e.target.value })}
                />
              </Field>
              <Field label="Giá (đ)" htmlFor={`${prefix}-${m.id}-price`}>
                <MoneyInput
                  id={`${prefix}-${m.id}-price`}
                  value={m.price}
                  onChange={(price) => setItem(m.id, { price })}
                />
              </Field>
              <Field label="Giá hiển thị (tuỳ chọn)" htmlFor={`${prefix}-${m.id}-plabel`}>
                <Input
                  id={`${prefix}-${m.id}-plabel`}
                  placeholder="VD: 450.000đ / kg"
                  value={m.priceLabel ?? ''}
                  onChange={(e) => setItem(m.id, { priceLabel: e.target.value || undefined })}
                />
              </Field>
              <Field label="Đơn vị" htmlFor={`${prefix}-${m.id}-unit`}>
                <Input
                  id={`${prefix}-${m.id}-unit`}
                  placeholder="Phần, Nồi…"
                  value={m.unit ?? ''}
                  onChange={(e) => setItem(m.id, { unit: e.target.value || undefined })}
                />
              </Field>
              <Field label="Mô tả" htmlFor={`${prefix}-${m.id}-desc`}>
                <Input
                  id={`${prefix}-${m.id}-desc`}
                  value={m.description}
                  onChange={(e) => setItem(m.id, { description: e.target.value })}
                />
              </Field>
              <div className="flex items-center gap-3 pb-2">
                <Toggle
                  id={`${prefix}-${m.id}-vis`}
                  label="Hiện"
                  checked={m.visible}
                  onChange={(visible) => setItem(m.id, { visible })}
                />
                <Button
                  variant="ghost"
                  size="icon-sm"
                  aria-label={`Xoá ${m.name}`}
                  className="text-[var(--color-danger)]"
                  onClick={() =>
                    onChange({ ...block, menu: block.menu.filter((x) => x.id !== m.id) })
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
  );
}
