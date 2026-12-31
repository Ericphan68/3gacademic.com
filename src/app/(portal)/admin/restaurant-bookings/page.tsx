import { PortalHeader } from '@/components/dashboard/portal-shell';
import { BookingRequestManager } from '@/features/admin/booking-request-manager';
import { listBookingRequests } from '@/server/services/bookingRequestService';

export const dynamic = 'force-dynamic';

export default async function AdminRestaurantBookingsPage() {
  const requests = await listBookingRequests('restaurant');
  return (
    <div>
      <PortalHeader
        title="Đơn Nhà Hàng"
        description="Khách đặt bàn Lotus Restaurant từ trang Nhà hàng. Gọi lại để xác nhận số khách, giờ đến rồi cập nhật trạng thái."
      />
      <BookingRequestManager requests={requests} />
    </div>
  );
}
