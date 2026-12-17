import { PortalHeader } from '@/components/dashboard/portal-shell';
import { BookingRequestManager } from '@/features/admin/booking-request-manager';
import { listBookingRequests } from '@/server/services/bookingRequestService';

export const dynamic = 'force-dynamic';

export default async function AdminBookingRequestsPage() {
  const requests = await listBookingRequests();
  return (
    <div>
      <PortalHeader
        title="Yêu cầu đặt lịch"
        description="Khách gửi từ trang Đặt lịch (không cần tài khoản). Gọi lại để xác nhận rồi cập nhật trạng thái. Khách thanh toán tại quầy."
      />
      <BookingRequestManager requests={requests} />
    </div>
  );
}
