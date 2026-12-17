import type { Route } from 'next';

export interface NavItem {
  label: string;
  labelEn: string;
  href: Route;
  description?: string;
}

export interface NavGroup {
  title: string;
  titleEn: string;
  items: NavItem[];
}

/**
 * Menu chính trên header desktop.
 *
 * Các mục có `children` sẽ hiển thị dạng dropdown khi hover hoặc focus.
 * Gom nhóm giúp thanh menu chỉ còn 5 mục cấp một, luôn đủ chỗ trên một hàng
 * và người dùng dễ quét hơn so với 10 mục phẳng.
 */
export interface MainNavEntry {
  label: string;
  labelEn: string;
  href: Route;
  children?: NavItem[];
}

export const MAIN_NAV: MainNavEntry[] = [
  {
    label: 'Về chúng tôi',
    labelEn: 'About us',
    href: '/about',
    children: [
      { label: 'Giới thiệu Lotus Golf', labelEn: 'Our story', href: '/about', description: 'Câu chuyện, giá trị và đội ngũ' },
      { label: 'Tin tức', labelEn: 'News', href: '/thu-vien', description: 'Tin mới, sự kiện và bài viết' },
      { label: 'Câu hỏi thường gặp', labelEn: 'FAQ', href: '/faq', description: 'Giải đáp nhanh trước khi đến sân' },
    ],
  },
  {
    label: 'Chơi golf',
    labelEn: 'Play',
    href: '/choi-golf',
    children: [
      { label: 'Gói 50 bóng tập', labelEn: '50-ball bucket', href: '/choi-golf#bong-50', description: 'Khởi động nhanh ở sân tập' },
      { label: 'Gói 100 bóng tập', labelEn: '100-ball bucket', href: '/choi-golf#bong-100', description: 'Gói tập phổ biến nhất' },
      { label: 'Thuê gậy', labelEn: 'Club rental', href: '/choi-golf#thue-gay', description: 'Bộ gậy đầy đủ cho một người' },
      { label: 'Ra sân 1 vòng 9 hố', labelEn: '9-hole round', href: '/choi-golf#ra-san-tee-dai', description: 'Tee dài hoặc tee ngắn cho người mới' },
      { label: 'Giới thiệu sân', labelEn: 'The course', href: '/choi-golf#gioi-thieu-san', description: 'Sân golf 9 hố giữa thành phố' },
    ],
  },
  {
    label: 'Học golf',
    labelEn: 'Lessons',
    href: '/hoc-golf',
    children: [
      { label: 'Tất cả gói học', labelEn: 'All lessons', href: '/hoc-golf', description: 'So sánh và chọn cách học phù hợp' },
      { label: 'Học & trải nghiệm cùng HLV', labelEn: 'Intro lesson', href: '/hoc-golf#hoc-sgi', description: 'Buổi học nhóm 4 giờ cho người mới' },
      { label: 'Khoá cơ bản cho người mới', labelEn: 'Beginner course', href: '/hoc-golf#hoc-co-ban', description: 'Từ cầm gậy đến swing hoàn chỉnh' },
      { label: 'Kèm riêng 1 kèm 1', labelEn: 'Private coaching', href: '/hoc-golf#hoc-1-kem-1', description: 'Lộ trình riêng theo mục tiêu' },
      { label: 'Golf cho trẻ em', labelEn: 'Junior golf', href: '/hoc-golf#hoc-tre-em', description: 'Lớp vui nhộn cho các bé' },
      { label: 'Đăng ký học', labelEn: 'Sign up', href: '/dat-lich?dich-vu=hoc-sgi', description: 'Gửi đăng ký, Lotus gọi tư vấn' },
    ],
  },
  { label: 'Cà Phê Lotus', labelEn: 'Lotus Café', href: '/ca-phe' },
  {
    label: 'Nhà hàng',
    labelEn: 'Restaurant',
    href: '/nha-hang',
    children: [
      { label: 'Giới thiệu nhà hàng', labelEn: 'About', href: '/nha-hang#gioi-thieu', description: 'Không gian và giờ phục vụ' },
      { label: 'Thực đơn', labelEn: 'Menu', href: '/nha-hang#thuc-don', description: 'Món nhẹ, bento, món chính' },
      { label: 'Đặt bàn trước', labelEn: 'Reserve a table', href: '/nha-hang#dat-ban', description: 'Giữ chỗ, tiệc sinh nhật, liên hoan' },
    ],
  },
  { label: 'Khuyến mãi', labelEn: 'Offers', href: '/khuyen-mai' },
  { label: 'Liên hệ', labelEn: 'Contact', href: '/contact' },
];

/** Menu mobile. */
export const MOBILE_NAV_GROUPS: NavGroup[] = [
  {
    title: 'Về chúng tôi',
    titleEn: 'About us',
    items: [
      { label: 'Trang chủ', labelEn: 'Home', href: '/' },
      { label: 'Giới thiệu Lotus Golf', labelEn: 'Our story', href: '/about' },
      { label: 'Tin tức', labelEn: 'News', href: '/thu-vien' },
    ],
  },
  {
    title: 'Chơi golf',
    titleEn: 'Play',
    items: [
      { label: 'Gói bóng tập & ra sân 9 hố', labelEn: 'Play packages', href: '/choi-golf', description: '50 bóng, 100 bóng, thuê gậy, 1 vòng 9 hố' },
      { label: 'Giới thiệu sân', labelEn: 'The course', href: '/choi-golf#gioi-thieu-san' },
    ],
  },
  {
    title: 'Dịch vụ',
    titleEn: 'Services',
    items: [
      { label: 'Học golf', labelEn: 'Lessons', href: '/hoc-golf', description: 'Học cùng huấn luyện viên' },
      { label: 'Cà Phê Lotus', labelEn: 'Lotus Café', href: '/ca-phe', description: 'Cà phê Lavazza, nước ép, điểm tâm, Golf Bar' },
      { label: 'Nhà hàng', labelEn: 'Restaurant', href: '/nha-hang', description: 'Thực đơn, đặt bàn, đặt tiệc' },
      { label: 'Khuyến mãi', labelEn: 'Offers', href: '/khuyen-mai' },
    ],
  },
  {
    title: 'Thông tin',
    titleEn: 'Info',
    items: [
      { label: 'Liên hệ & chỉ đường', labelEn: 'Contact', href: '/contact' },
      { label: 'Câu hỏi thường gặp', labelEn: 'FAQ', href: '/faq' },
    ],
  },
];

/** Sidebar Dashboard khách hàng. */
export const DASHBOARD_NAV = [
  { label: 'Tổng quan', href: '/dashboard' as Route, icon: 'LayoutDashboard' },
  { label: 'Lịch đặt', href: '/dashboard/bookings' as Route, icon: 'CalendarCheck' },
  { label: 'Hội viên', href: '/dashboard/membership' as Route, icon: 'Crown' },
  { label: 'Ví Lotus', href: '/dashboard/wallet' as Route, icon: 'Wallet' },
  { label: 'Voucher', href: '/dashboard/vouchers' as Route, icon: 'Ticket' },
  { label: 'Buổi học', href: '/dashboard/lessons' as Route, icon: 'GraduationCap' },
  { label: 'Sự kiện', href: '/dashboard/events' as Route, icon: 'Trophy' },
  { label: 'Hồ sơ', href: '/dashboard/profile' as Route, icon: 'UserRound' },
] as const;

/** Sidebar khu quản trị. */
export const ADMIN_NAV = [
  { label: 'Tổng quan', href: '/admin' as Route, icon: 'LayoutDashboard' },
  { label: 'Yêu cầu đặt lịch', href: '/admin/booking-requests' as Route, icon: 'CalendarCheck' },
  { label: 'Banner trang chủ', href: '/admin/banners' as Route, icon: 'Sparkles' },
  { label: 'Dịch vụ & giá', href: '/admin/catalog' as Route, icon: 'ReceiptText' },
  { label: 'Liên hệ', href: '/admin/registrations' as Route, icon: 'MessageCircle' },
  { label: 'Nội dung', href: '/admin/content' as Route, icon: 'BookOpen' },
  { label: 'Tin tức', href: '/admin/posts' as Route, icon: 'Newspaper' },
  { label: 'FAQ', href: '/admin/faq' as Route, icon: 'HelpCircle' },
  { label: 'Cấu hình', href: '/admin/settings' as Route, icon: 'Settings' },
  // Tạm ẩn (bản tối giản): Booking cũ, Gói trải nghiệm, Hội viên, Voucher, Sự kiện,
  // Đăng ký SK, Đơn F&B, Huấn luyện viên, Nạp ví, Khách hàng — trang vẫn còn ở /admin/*.
] as const;

/** Sidebar Coach Portal. */
export const COACH_NAV = [
  { label: 'Tổng quan', href: '/coach-portal' as Route, icon: 'LayoutDashboard' },
  { label: 'Học viên', href: '/coach-portal/students' as Route, icon: 'Users' },
  { label: 'Lịch dạy', href: '/coach-portal/schedule' as Route, icon: 'CalendarDays' },
  { label: 'Hoa hồng', href: '/coach-portal/commission' as Route, icon: 'BadgeDollarSign' },
  { label: 'Giới thiệu', href: '/coach-portal/referrals' as Route, icon: 'Share2' },
] as const;

/** Cấu trúc footer. */
export const FOOTER_NAV: NavGroup[] = [
  {
    title: 'Chơi golf',
    titleEn: 'Play',
    items: [
      { label: 'Gói bóng tập', labelEn: 'Range buckets', href: '/choi-golf' },
      { label: 'Thuê gậy', labelEn: 'Club rental', href: '/choi-golf#thue-gay' },
      { label: 'Ra sân 9 hố', labelEn: '9-hole round', href: '/choi-golf#ra-san-tee-dai' },
      { label: 'Đặt lịch', labelEn: 'Book', href: '/dat-lich' },
    ],
  },
  {
    title: 'Dịch vụ',
    titleEn: 'Services',
    items: [
      { label: 'Học golf', labelEn: 'Lessons', href: '/hoc-golf' },
      { label: 'Cà Phê Lotus', labelEn: 'Lotus Café', href: '/ca-phe' },
      { label: 'Nhà hàng', labelEn: 'Restaurant', href: '/nha-hang' },
      { label: 'Khuyến mãi', labelEn: 'Offers', href: '/khuyen-mai' },
    ],
  },
  {
    title: 'Thông tin',
    titleEn: 'Info',
    items: [
      { label: 'Về chúng tôi', labelEn: 'About', href: '/about' },
      { label: 'Tin tức', labelEn: 'News', href: '/thu-vien' },
      { label: 'Câu hỏi thường gặp', labelEn: 'FAQ', href: '/faq' },
      { label: 'Liên hệ', labelEn: 'Contact', href: '/contact' },
    ],
  },
];
