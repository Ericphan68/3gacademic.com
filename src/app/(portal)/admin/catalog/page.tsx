import Link from 'next/link';

import { PortalHeader } from '@/components/dashboard/portal-shell';
import { Button } from '@/components/ui/button';
import { CatalogEditor } from '@/features/admin/catalog-editor';
import { getCatalog } from '@/server/services/serviceCatalogService';

export const dynamic = 'force-dynamic';

export default async function AdminCatalogPage() {
  const catalog = await getCatalog();
  return (
    <div>
      <PortalHeader
        title="Dịch vụ & giá"
        description="Sửa gói chơi golf, gói học, thuê gậy, thực đơn nhà hàng và khuyến mãi. Bấm Lưu là website cập nhật ngay."
        action={
          <Button asChild variant="outline">
            <Link href="/choi-golf" target="_blank" rel="noopener noreferrer">
              Xem trang public
            </Link>
          </Button>
        }
      />
      <CatalogEditor initial={catalog} />
    </div>
  );
}
