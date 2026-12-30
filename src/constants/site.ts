/** Cấu hình trung tâm cho thương hiệu, liên hệ và SEO. */

const PRODUCTION_URL = 'https://lotusgolfcenter.com';

/**
 * URL gốc của website.
 * Ở production LUÔN dùng domain thật (lotusgolfcenter.com) để không bị phụ thuộc
 * vào biến NEXT_PUBLIC_SITE_URL trên máy chủ — biến này từng bị đặt nhầm sang
 * domain khác, làm hỏng link email xác nhận và các thẻ SEO (canonical/og/sitemap).
 * Chỉ khi chạy dev (localhost) mới cho phép ghi đè bằng biến môi trường.
 */
export const SITE_URL =
  process.env.NODE_ENV === 'production'
    ? PRODUCTION_URL
    : (process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000');

export const SITE = {
  name: 'Lotus Golf Center',
  shortName: 'Lotus Golf',
  legalName: 'Lotus Golf Center',
  tagline: 'Golf thông minh. Dịch vụ từ trái tim. Kết nối bền vững.',
  taglineEn: 'Smart Golf. Heartfelt Service. Lasting Connections.',
  heroHeadline: 'A New Standard of Golf Experience',
  description:
    'Sân golf 9 hố, sân tập bóng, học golf cùng huấn luyện viên và nhà hàng ngay cạnh sân. Đặt lịch online, thanh toán tại quầy.',
  url: SITE_URL,
  locale: 'vi_VN',
  ogImage: '/images/lotus/og-lotus-golf.jpg',
} as const;

export const CONTACT = {
  // Không đọc từ biến môi trường: trên máy chủ các biến này còn giữ số/email mẫu.
  hotline: '0917 999 148',
  email: 'info@lotusgolfcenter.com',
  zalo: 'https://zalo.me/0917999148',
  whatsapp: 'https://wa.me/84917999148',
  /** Đường dây đặt tiệc của Lotus Restaurant (theo poster nhà hàng). */
  restaurantHotline: '0918 898 481',
  addressLine: 'Số 9 Liên Phường, Bình Trưng, TP. Hồ Chí Minh',
  addressShort: '9 Liên Phường, TP. Hồ Chí Minh',
  district: 'TP. Hồ Chí Minh',
  country: 'VN',
  postalCode: '700000',
  /** Toạ độ ghim "Lotus Golf - 9 hole course & drive range" trên Google Maps. */
  geo: { lat: 10.8018827, lng: 106.7620361 },
  /** Link chia sẻ của ghim trên Google Maps (Admin → Cấu hình có thể đổi). */
  mapUrl: 'https://maps.app.goo.gl/N2BbxSkDjbFrgp8Z7',
  /** Bản đồ nhúng ở trang Liên hệ, đặt ghim đúng toạ độ sân (không cần API key). */
  mapEmbedUrl:
    'https://maps.google.com/maps?q=Lotus+Golf+-+9+hole+course+%26+drive+range&ll=10.8018827,106.7620361&z=16&output=embed',
  openHours: '06:00 – 22:00',
  openTime: '06:00',
  closeTime: '22:00',
  parkingNote:
    'Bãi xe riêng trong khuôn viên, miễn phí cho khách đặt lịch. Lối vào dành cho ô tô ở cổng số 2, xe máy ở cổng số 1.',
} as const;

export const BRAND_VALUES = [
  { title: 'Tận tâm', description: 'Phục vụ bằng sự quan tâm thật, không theo kịch bản.' },
  { title: 'Tôn trọng', description: 'Mỗi khách hàng đều được đón tiếp như một hội viên.' },
  { title: 'Trung tín', description: 'Đã cam kết là thực hiện, đúng giờ và đúng chất lượng.' },
  { title: 'Minh bạch', description: 'Giá, quyền lợi và chính sách luôn rõ ràng, không ẩn phí.' },
  { title: 'Đổi mới', description: 'Công nghệ giúp vận hành mượt để con người tập trung phục vụ.' },
  { title: 'Cộng đồng', description: 'Golf là cầu nối để mọi người gặp nhau và gắn bó lâu dài.' },
] as const;

/** Khung giờ hoạt động dùng cho booking & lịch HLV. */
export const OPERATING_HOURS = {
  start: 6,
  end: 22,
} as const;

export const SEO_KEYWORDS = [
  'Lotus Golf Center',
  'sân tập golf',
  'học golf',
  'huấn luyện viên golf',
  'golf cho người mới',
  'golf doanh nghiệp',
  'golf tour',
  'golf academy',
  'đặt lịch golf',
  'hội viên golf',
];

/** Tài khoản demo hiển thị công khai trên trang đăng nhập. */
export const DEMO_ACCOUNTS = [
  {
    role: 'Khách hàng',
    email: 'customer@lotusgolf.vn',
    password: 'Demo123!',
    description: 'Xem Dashboard khách hàng, ví, voucher, booking và buổi học.',
  },
  {
    role: 'Huấn luyện viên',
    email: 'coach@lotusgolf.vn',
    password: 'Demo123!',
    description: 'Xem Coach Portal: học viên, lịch dạy, hoa hồng và referral.',
  },
  {
    role: 'Quản trị viên',
    email: 'admin@lotusgolf.vn',
    password: 'Demo123!',
    description: 'Khu quản trị: toàn bộ booking, đăng ký, khách hàng và doanh thu.',
  },
] as const;

export const STORAGE_KEYS = {
  auth: 'lotus.auth.v1',
  users: 'lotus.users.v1',
  bookings: 'lotus.bookings.v1',
  wallet: 'lotus.wallet.v1',
  vouchers: 'lotus.vouchers.v1',
  membership: 'lotus.membership.v1',
  events: 'lotus.event-registrations.v1',
  lessons: 'lotus.lessons.v1',
  fnbCart: 'lotus.fnb-cart.v1',
  fnbOrders: 'lotus.fnb-orders.v1',
  favorites: 'lotus.favorites.v1',
  leads: 'lotus.leads.v1',
  bookingDraft: 'lotus.booking-draft.v1',
  locale: 'lotus.locale.v1',
  theme: 'lotus.theme.v1',
  announcement: 'lotus.announcement.v1',
} as const;

/**
 * Điểm Google Maps của ghim "Lotus Golf - 9 hole course & drive range".
 * Xem lại ngày 30/12/2026: 4,5 sao, 121 đánh giá. Cập nhật tay khi điểm đổi.
 * Trang chủ ghi "hơn 120 đánh giá" (làm tròn xuống) để vẫn đúng khi có thêm đánh giá.
 */
export const GOOGLE_RATING = { score: 4.5, count: 121, checkedAt: '2026-12-30' } as const;
