'use client';

import { Save } from 'lucide-react';
import { useState } from 'react';
import { toast } from 'sonner';

import { Button } from '@/components/ui/button';
import { Field, Input } from '@/components/ui/form-fields';

export interface ContactForm {
  name: string;
  hotline: string;
  email: string;
  address: string;
  mapUrl: string;
  openHours: string;
  zalo: string;
  whatsapp: string;
  facebook: string;
  instagram: string;
  youtube: string;
  tiktok: string;
  bankName: string;
  accountNumber: string;
  accountHolder: string;
  branch: string;
  /** Số đồng cho 1 USD, ví dụ "26000". */
  usdRate: string;
  /** Mã xác minh Google Search Console. */
  googleVerification: string;
}

export function SettingsEditor({ initial }: { initial: ContactForm }) {
  const [saved, setSaved] = useState<ContactForm>(initial);
  const [form, setForm] = useState<ContactForm>(initial);
  const [saving, setSaving] = useState(false);

  const dirty = JSON.stringify(form) !== JSON.stringify(saved);
  const set = (key: keyof ContactForm) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm({ ...form, [key]: e.target.value });

  const save = async () => {
    setSaving(true);
    const res = await fetch('/api/admin/settings', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form),
    });
    setSaving(false);
    if (!res.ok) {
      const body = (await res.json().catch(() => null)) as { error?: string } | null;
      toast.error('Lưu chưa thành công', { description: body?.error });
      return;
    }
    toast.success('Đã lưu', { description: 'Thông tin đã cập nhật trên toàn website.' });
    setSaved(form);
  };

  return (
    <div className="max-w-2xl space-y-8">
      <section>
        <h2 className="mb-4 text-lg">Thông tin chung</h2>
        <div className="space-y-4">
          <Field label="Tên website" htmlFor="s-name">
            <Input id="s-name" value={form.name} onChange={set('name')} />
          </Field>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Hotline" htmlFor="s-hotline">
              <Input id="s-hotline" value={form.hotline} onChange={set('hotline')} />
            </Field>
            <Field label="Email" htmlFor="s-email">
              <Input id="s-email" type="email" value={form.email} onChange={set('email')} />
            </Field>
          </div>
          <Field label="Địa chỉ" htmlFor="s-address">
            <Input id="s-address" value={form.address} onChange={set('address')} />
          </Field>
          <Field
            label="Link Google Maps"
            htmlFor="s-map"
            helper="Mở Google Maps → tìm Lotus Golf → Chia sẻ → Sao chép đường liên kết. Dùng cho mọi nút Chỉ đường trên website."
          >
            <Input
              id="s-map"
              type="url"
              value={form.mapUrl}
              onChange={set('mapUrl')}
              placeholder="https://maps.app.goo.gl/..."
            />
          </Field>
          <Field label="Giờ mở cửa" htmlFor="s-hours" helper="Ví dụ: 06:00 – 22:00">
            <Input id="s-hours" value={form.openHours} onChange={set('openHours')} />
          </Field>
        </div>
      </section>

      <section>
        <h2 className="mb-4 text-lg">Mạng xã hội</h2>
        <div className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Zalo" htmlFor="s-zalo">
              <Input
                id="s-zalo"
                value={form.zalo}
                onChange={set('zalo')}
                placeholder="https://zalo.me/..."
              />
            </Field>
            <Field label="WhatsApp" htmlFor="s-wa" helper="Dán link wa.me kèm số (mã VN 84).">
              <Input
                id="s-wa"
                value={form.whatsapp}
                onChange={set('whatsapp')}
                placeholder="https://wa.me/8490..."
              />
            </Field>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Facebook" htmlFor="s-fb">
              <Input
                id="s-fb"
                value={form.facebook}
                onChange={set('facebook')}
                placeholder="https://facebook.com/..."
              />
            </Field>
            <Field label="Instagram" htmlFor="s-ig">
              <Input
                id="s-ig"
                value={form.instagram}
                onChange={set('instagram')}
                placeholder="https://instagram.com/..."
              />
            </Field>
            <Field label="YouTube" htmlFor="s-yt">
              <Input
                id="s-yt"
                value={form.youtube}
                onChange={set('youtube')}
                placeholder="https://youtube.com/..."
              />
            </Field>
            <Field label="TikTok" htmlFor="s-tt">
              <Input
                id="s-tt"
                value={form.tiktok}
                onChange={set('tiktok')}
                placeholder="https://tiktok.com/..."
              />
            </Field>
          </div>
        </div>
      </section>

      <section>
        <h2 className="mb-1 text-lg">Google Search Console</h2>
        <p className="mb-4 text-sm text-[var(--color-muted)]">
          Để Google nhận diện website là của Lotus: vào search.google.com/search-console, thêm
          lotusgolfcenter.com, chọn cách xác minh &quot;Thẻ HTML&quot;, dán thẻ Google đưa vào ô
          dưới rồi bấm Lưu, sau đó quay lại Google bấm Xác minh.
        </p>
        <Field label="Thẻ hoặc mã xác minh Google" htmlFor="s-gsc">
          <Input
            id="s-gsc"
            value={form.googleVerification}
            onChange={set('googleVerification')}
            placeholder='<meta name="google-site-verification" content="…" />'
          />
        </Field>
      </section>

      <section>
        <h2 className="mb-1 text-lg">Tỷ giá USD</h2>
        <p className="mb-4 text-sm text-[var(--color-muted)]">
          Khách chọn USD ở nút tiền tệ (bản tiếng Anh mặc định USD) thì giá trên web được quy đổi
          theo tỷ giá này. Chỉ để tham khảo, khách vẫn thanh toán bằng VND.
        </p>
        <Field label="1 USD bằng bao nhiêu đồng" htmlFor="s-usd">
          <Input
            id="s-usd"
            inputMode="numeric"
            value={form.usdRate}
            onChange={set('usdRate')}
            placeholder="26000"
            className="max-w-xs"
          />
        </Field>
      </section>

      <section>
        <h2 className="mb-1 text-lg">Tài khoản ngân hàng (nhận nạp ví)</h2>
        <p className="mb-4 text-sm text-[var(--color-muted)]">
          Thông tin này hiển thị cho khách khi họ nạp tiền vào ví để chuyển khoản.
        </p>
        <div className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Ngân hàng" htmlFor="s-bank">
              <Input
                id="s-bank"
                value={form.bankName}
                onChange={set('bankName')}
                placeholder="Vietcombank"
              />
            </Field>
            <Field label="Số tài khoản" htmlFor="s-acc">
              <Input
                id="s-acc"
                value={form.accountNumber}
                onChange={set('accountNumber')}
                placeholder="0123456789"
              />
            </Field>
            <Field label="Chủ tài khoản" htmlFor="s-holder">
              <Input
                id="s-holder"
                value={form.accountHolder}
                onChange={set('accountHolder')}
                placeholder="CONG TY TNHH LOTUS GOLF"
              />
            </Field>
            <Field label="Chi nhánh (tuỳ chọn)" htmlFor="s-branch">
              <Input
                id="s-branch"
                value={form.branch}
                onChange={set('branch')}
                placeholder="Chi nhánh TP.HCM"
              />
            </Field>
          </div>
        </div>
      </section>

      <div className="flex items-center justify-end gap-3 border-t border-[var(--color-border)] pt-5">
        {dirty ? (
          <span className="text-xs text-[var(--color-warning)]">Có thay đổi chưa lưu</span>
        ) : null}
        <Button variant="accent" size="lg" onClick={save} loading={saving} disabled={!dirty}>
          <Save aria-hidden />
          Lưu thay đổi
        </Button>
      </div>
    </div>
  );
}
