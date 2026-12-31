import { PortalHeader } from '@/components/dashboard/portal-shell';
import { DataExport } from '@/features/admin/data-export';

export default function AdminExportPage() {
  return (
    <div>
      <PortalHeader
        title="Xuất dữ liệu"
        description="Tải danh sách khách gửi qua web về máy dưới dạng file Excel (.xlsx), mở được bằng Excel, Google Sheets hoặc Numbers."
      />
      <DataExport />
    </div>
  );
}
