import { PortalHeader } from '@/components/dashboard/portal-shell';
import { SettingsEditor } from '@/features/admin/settings-editor';
import { TelegramConnect } from '@/features/admin/telegram-connect';
import {
  getBankSettings,
  getContactSettings,
  getGoogleVerification,
  getUsdRate,
} from '@/server/services/settingsService';
import { getTelegramStatus } from '@/server/services/telegramService';

export const dynamic = 'force-dynamic';

export default async function AdminSettingsPage() {
  const [contact, bank, telegram, usdRate, googleVerification] = await Promise.all([
    getContactSettings(),
    getBankSettings(),
    getTelegramStatus(),
    getUsdRate(),
    getGoogleVerification(),
  ]);

  return (
    <div>
      <PortalHeader
        title="Cấu hình website"
        description="Thông tin liên hệ, mạng xã hội và tài khoản ngân hàng. Bấm Lưu là toàn website cập nhật ngay."
      />
      <TelegramConnect initial={telegram} />
      <SettingsEditor
        initial={{ ...contact, ...bank, usdRate: String(usdRate), googleVerification }}
      />
    </div>
  );
}
