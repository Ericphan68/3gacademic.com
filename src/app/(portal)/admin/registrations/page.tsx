import { PortalHeader } from '@/components/dashboard/portal-shell';
import { LeadsTable } from '@/features/admin/leads-table';
import { listLeads } from '@/server/services/leadService';

export const dynamic = 'force-dynamic';

export default async function AdminRegistrationsPage() {
  const leads = await listLeads();

  return (
    <div>
      <PortalHeader
        title="Liên hệ"
        description="Tin nhắn gửi từ form Liên hệ trên website. Yêu cầu đặt lịch nằm ở mục Yêu cầu đặt lịch."
      />
      <LeadsTable leads={leads} />
    </div>
  );
}
