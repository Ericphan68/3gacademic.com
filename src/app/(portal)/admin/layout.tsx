import { AdminShell } from '@/components/admin/admin-shell';
import { getAdminSession } from '@/server/auth/current-admin';
import { ROLE_LABELS } from '@/server/rbac';
import { getPendingCounts } from '@/server/services/pendingService';

export const dynamic = 'force-dynamic';

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const session = await getAdminSession();

  // Chưa đăng nhập → chỉ render children (trang /admin/login). Middleware đã chặn
  // các trang khác của /admin và chuyển hướng về /admin/login.
  if (!session) {
    return <>{children}</>;
  }

  const pending = await getPendingCounts();

  return (
    <AdminShell email={session.email} roleLabel={ROLE_LABELS[session.role]} pending={pending}>
      {children}
    </AdminShell>
  );
}
