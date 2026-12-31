import { PortalHeader } from '@/components/dashboard/portal-shell';
import { BookingRequestManager } from '@/features/admin/booking-request-manager';
import { listBookingRequests } from '@/server/services/bookingRequestService';

export const dynamic = 'force-dynamic';

export default async function AdminBookingRequestsPage() {
  const requests = await listBookingRequests('golf');
  return (
    <div>
      <PortalHeader
        title="Đơn Golf"
        description="Khách đặt sân tập, ra sân 9 hố, Golf Night… từ trang Đặt lịch (không cần tài khoản). Gọi lại để xác nhận rồi cập nhật trạng thái. Khách thanh toán tại quầy."
      />
      <BookingRequestManager requests={requests} />
    </div>
  );
}
