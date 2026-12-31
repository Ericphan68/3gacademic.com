import type { Route } from 'next';

export interface NavItem {
  label: string;
  labelEn: string;
  /** Tên tiếng Hàn (thiếu → dùng tiếng Anh). */
  labelKo?: string;
  href: Route;
  description?: string;
  descriptionEn?: string;
  descriptionKo?: string;
  /** Tạm ẩn khỏi menu (trang vẫn còn, mở lại bằng cách bỏ cờ này). */
  hidden?: boolean;
}

export interface NavGroup {
  title: string;
  titleEn: string;
  titleKo: string;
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
  labelKo?: string;
  href: Route;
  children?: NavItem[];
  /** Tạm ẩn khỏi menu (trang vẫn còn, mở lại bằng cách bỏ cờ này). */
  hidden?: boolean;
}

/** Tạm ẩn Học golf khỏi mọi menu (header, menu điện thoại, footer) — đổi thành false để hiện lại. */
const LESSONS_HIDDEN = true;

const ALL_MAIN_NAV: MainNavEntry[] = [
  {
    label: 'Về chúng tôi',
    labelEn: 'About us',
    labelKo: '회사 소개',
    href: '/about',
    children: [
      {
        label: 'Giới thiệu Lotus Golf',
        labelEn: 'Our story',
        labelKo: '로터스 골프 소개',
        href: '/about',
        description: 'Câu chuyện, giá trị và đội ngũ',
      },
      {
        label: 'Câu hỏi thường gặp',
        labelEn: 'FAQ',
        labelKo: '자주 묻는 질문',
        href: '/faq',
        description: 'Giải đáp nhanh trước khi đến sân',
      },
    ],
  },
  {
    label: 'Chơi golf',
    labelEn: 'Play',
    labelKo: '골프 플레이',
    href: '/choi-golf',
    children: [
      {
        label: 'Bóng tập',
        labelEn: 'Practice balls',
        labelKo: '연습볼',
        href: '/choi-golf#bong-50',
        description: '50, 100 bóng và thẻ 1.000 bóng',
        descriptionEn: '50 or 100 balls and the 1,000-ball card',
        descriptionKo: '연습볼 50개·100개, 1,000개 카드',
      },
      {
        label: 'Ra sân 9 hố',
        labelEn: '9-hole round',
        labelKo: '9홀 라운드',
        href: '/choi-golf#ra-san-ngay-thuong',
        description: 'Giá theo khung giờ, cuối tuần 500.000đ',
        descriptionEn: 'Prices by time of day, weekends 500,000đ',
        descriptionKo: '시간대별 요금, 주말 500,000đ',
      },
      {
        label: 'Golf Night & BBQ',
        labelEn: 'Golf Night & BBQ',
        labelKo: '골프 나이트 & BBQ',
        href: '/khuyen-mai',
        description: 'Sân lên đèn mỗi tối · BBQ Thứ Ba, Thứ Sáu',
        descriptionEn: 'Floodlit every night · BBQ on Tue & Fri',
        descriptionKo: '매일 밤 야간 조명 · 화·금 BBQ',
      },
      {
        label: 'Gói hội viên',
        labelEn: 'Memberships',
        labelKo: '회원 패키지',
        href: '/choi-golf#goi-hoi-vien',
        description: 'Combo, Member và VIP',
        descriptionEn: 'Combo, Member and VIP',
        descriptionKo: '콤보, 멤버, VIP',
      },
      {
        label: 'Thuê gậy',
        labelEn: 'Club rental',
        labelKo: '클럽 대여',
        href: '/choi-golf#thue-gay',
        description: 'Bộ gậy đầy đủ cho một người',
      },
      {
        label: 'Giới thiệu sân',
        labelEn: 'The course',
        labelKo: '코스 소개',
        href: '/choi-golf#gioi-thieu-san',
        description: 'Sân golf 9 hố giữa thành phố',
      },
    ],
  },
  {
    label: 'Học golf',
    labelEn: 'Lessons',
    labelKo: '골프 레슨',
    href: '/hoc-golf',
    hidden: LESSONS_HIDDEN,
    children: [
      {
        label: 'Tất cả gói học',
        labelEn: 'All lessons',
        labelKo: '전체 레슨',
        href: '/hoc-golf',
        description: 'So sánh và chọn cách học phù hợp',
      },
      {
        label: 'Học & trải nghiệm cùng HLV',
        labelEn: 'Intro lesson',
        labelKo: '코치 체험 레슨',
        href: '/hoc-golf#hoc-sgi',
        description: 'Buổi học nhóm 4 giờ cho người mới',
      },
      {
        label: 'Khoá cơ bản cho người mới',
        labelEn: 'Beginner course',
        labelKo: '초보자 기본 과정',
        href: '/hoc-golf#hoc-co-ban',
        description: 'Từ cầm gậy đến swing hoàn chỉnh',
      },
      {
        label: 'Kèm riêng 1 kèm 1',
        labelEn: 'Private coaching',
        labelKo: '1:1 개인 레슨',
        href: '/hoc-golf#hoc-1-kem-1',
        description: 'Lộ trình riêng theo mục tiêu',
      },
      {
        label: 'Golf cho trẻ em',
        labelEn: 'Junior golf',
        labelKo: '주니어 골프',
        href: '/hoc-golf#hoc-tre-em',
        description: 'Lớp vui nhộn cho các bé',
      },
      {
        label: 'Đăng ký học',
        labelEn: 'Sign up',
        labelKo: '레슨 신청',
        href: '/dat-lich?dich-vu=hoc-sgi',
        description: 'Gửi đăng ký, Lotus gọi tư vấn',
      },
    ],
  },
  { label: 'Cà Phê Lotus', labelEn: 'Lotus Café', labelKo: '로터스 카페', href: '/ca-phe' },
  {
    label: 'Nhà hàng',
    labelEn: 'Restaurant',
    labelKo: '레스토랑',
    href: '/nha-hang',
    children: [
      {
        label: 'Giới thiệu nhà hàng',
        labelEn: 'About',
        labelKo: '레스토랑 소개',
        href: '/nha-hang#gioi-thieu',
        description: 'Không gian và giờ phục vụ',
      },
      {
        label: 'Thực đơn',
        labelEn: 'Menu',
        labelKo: '메뉴',
        href: '/nha-hang#thuc-don',
        description: 'Món nhẹ, bento, món chính',
      },
      {
        label: 'Combo & thực đơn tiệc',
        labelEn: 'Combos & party menus',
        labelKo: '콤보 & 연회 메뉴',
        href: '/nha-hang#combo',
        description: '4 combo nhóm, 7 thực đơn tiệc trọn bàn',
      },
      {
        label: 'Đặt bàn trước',
        labelEn: 'Reserve a table',
        labelKo: '테이블 예약',
        href: '/nha-hang#dat-ban',
        description: 'Giữ chỗ, tiệc sinh nhật, liên hoan',
      },
    ],
  },
  { label: 'Khuyến mãi', labelEn: 'Offers', labelKo: '프로모션', href: '/khuyen-mai' },
  // Trang /thu-vien chỉ có tiếng Việt → bản EN/KO ẩn mục này.
  {
    label: 'Khám phá & tin tức',
    labelEn: 'Discover & news',
    labelKo: '골프 지식 & 뉴스',
    href: '/thu-vien',
    children: [
      {
        label: 'Kiến thức golf',
        labelEn: 'Golf knowledge',
        labelKo: '골프 지식',
        href: '/thu-vien#kien-thuc',
        description: 'Nhập môn, kỹ thuật, luật, dụng cụ, văn hoá sân',
      },
      {
        label: 'Tin tức & sự kiện',
        labelEn: 'News & events',
        labelKo: '뉴스 & 이벤트',
        href: '/thu-vien#tin-tuc',
        description: 'Thông báo, giải đấu, ngày hội',
      },
      {
        label: 'Câu hỏi thường gặp',
        labelEn: 'FAQ',
        labelKo: '자주 묻는 질문',
        href: '/faq',
        description: 'Giải đáp nhanh trước khi đến sân',
      },
    ],
  },
  { label: 'Liên hệ', labelEn: 'Contact', labelKo: '문의하기', href: '/contact' },
];

/** Menu chính đang hiện (bỏ các mục tạm ẩn). */
export const MAIN_NAV: MainNavEntry[] = ALL_MAIN_NAV.filter((entry) => !entry.hidden);

/** Bỏ các mục tạm ẩn trong từng nhóm. */
const withoutHidden = (groups: NavGroup[]): NavGroup[] =>
  groups.map((group) => ({ ...group, items: group.items.filter((item) => !item.hidden) }));

/** Menu mobile. */
export const MOBILE_NAV_GROUPS: NavGroup[] = withoutHidden([
  {
    title: 'Về chúng tôi',
    titleEn: 'About us',
    titleKo: '회사 소개',
    items: [
      { label: 'Trang chủ', labelEn: 'Home', labelKo: '홈', href: '/' },
      {
        label: 'Giới thiệu Lotus Golf',
        labelEn: 'Our story',
        labelKo: '로터스 골프 소개',
        href: '/about',
      },
      { label: 'Khám phá & tin tức', labelEn: 'News', labelKo: '뉴스', href: '/thu-vien' },
    ],
  },
  {
    title: 'Chơi golf',
    titleEn: 'Play',
    titleKo: '골프 플레이',
    items: [
      {
        label: 'Gói bóng tập & ra sân 9 hố',
        labelEn: 'Practice & 9-hole rounds',
        labelKo: '연습볼 & 9홀 라운드',
        href: '/choi-golf',
        description: 'Bóng tập và ra sân 9 hố theo khung giờ, thẻ 1.000 bóng',
        descriptionEn: 'Practice balls and 9-hole rounds by time of day, 1,000-ball card',
        descriptionKo: '시간대별 연습볼·9홀 라운드, 1,000개 카드',
      },
      {
        label: 'Gói hội viên',
        labelEn: 'Memberships',
        labelKo: '회원 패키지',
        href: '/choi-golf#goi-hoi-vien',
      },
      {
        label: 'Giới thiệu sân',
        labelEn: 'The course',
        labelKo: '코스 소개',
        href: '/choi-golf#gioi-thieu-san',
      },
    ],
  },
  {
    title: 'Dịch vụ',
    titleEn: 'Services',
    titleKo: '서비스',
    items: [
      {
        label: 'Học golf',
        labelEn: 'Lessons',
        labelKo: '골프 레슨',
        href: '/hoc-golf',
        hidden: LESSONS_HIDDEN,
        description: 'Học cùng huấn luyện viên',
        descriptionEn: 'Learn with our coaches',
        descriptionKo: '코치와 함께 배우기',
      },
      {
        label: 'Cà Phê Lotus',
        labelEn: 'Lotus Café',
        labelKo: '로터스 카페',
        href: '/ca-phe',
        description: 'Cà phê Lavazza, nước ép, điểm tâm, Golf Bar',
        descriptionEn: 'Lavazza coffee, juices, breakfast, Golf Bar',
        descriptionKo: '라바짜 커피, 주스, 아침 식사, 골프 바',
      },
      {
        label: 'Nhà hàng',
        labelEn: 'Restaurant',
        labelKo: '레스토랑',
        href: '/nha-hang',
        description: 'Thực đơn, đặt bàn, đặt tiệc',
        descriptionEn: 'Menu, table booking, parties',
        descriptionKo: '메뉴, 테이블 예약, 연회',
      },
      { label: 'Khuyến mãi', labelEn: 'Offers', labelKo: '프로모션', href: '/khuyen-mai' },
    ],
  },
  {
    title: 'Thông tin',
    titleEn: 'Info',
    titleKo: '정보',
    items: [
      {
        label: 'Liên hệ & chỉ đường',
        labelEn: 'Contact & directions',
        labelKo: '문의 & 오시는 길',
        href: '/contact',
      },
      { label: 'Câu hỏi thường gặp', labelEn: 'FAQ', labelKo: '자주 묻는 질문', href: '/faq' },
    ],
  },
]);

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
  // Ba mục khách gửi đứng liền nhau, ngăn với phần quản lý nội dung bằng đường kẻ.
  // Đơn Golf và Đơn Nhà Hàng đều báo về cùng nhóm Telegram.
  { label: 'Đơn Golf', href: '/admin/booking-requests' as Route, icon: 'CalendarCheck' },
  { label: 'Đơn Nhà Hàng', href: '/admin/restaurant-bookings' as Route, icon: 'Utensils' },
  {
    label: 'Liên hệ',
    href: '/admin/registrations' as Route,
    icon: 'MessageCircle',
    dividerAfter: true,
  },
  { label: 'Banner trang chủ', href: '/admin/banners' as Route, icon: 'Sparkles' },
  { label: 'Dịch vụ & giá', href: '/admin/catalog' as Route, icon: 'ReceiptText' },
  { label: 'Thanh thông báo', href: '/admin/content' as Route, icon: 'BookOpen' },
  { label: 'Tin tức', href: '/admin/posts' as Route, icon: 'Newspaper' },
  { label: 'FAQ', href: '/admin/faq' as Route, icon: 'HelpCircle' },
  { label: 'Xuất dữ liệu', href: '/admin/export' as Route, icon: 'FileDown' },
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
export const FOOTER_NAV: NavGroup[] = withoutHidden([
  {
    title: 'Chơi golf',
    titleEn: 'Play',
    titleKo: '골프 플레이',
    items: [
      {
        label: 'Gói bóng tập',
        labelEn: 'Practice buckets',
        labelKo: '연습볼 패키지',
        href: '/choi-golf',
      },
      {
        label: 'Thuê gậy',
        labelEn: 'Club rental',
        labelKo: '클럽 대여',
        href: '/choi-golf#thue-gay',
      },
      {
        label: 'Ra sân 9 hố',
        labelEn: '9-hole round',
        labelKo: '9홀 라운드',
        href: '/choi-golf#ra-san-ngay-thuong',
      },
      {
        label: 'Gói hội viên',
        labelEn: 'Memberships',
        labelKo: '회원 패키지',
        href: '/choi-golf#goi-hoi-vien',
      },
      { label: 'Đặt lịch', labelEn: 'Book', labelKo: '예약', href: '/dat-lich' },
    ],
  },
  {
    title: 'Dịch vụ',
    titleEn: 'Services',
    titleKo: '서비스',
    items: [
      {
        label: 'Học golf',
        labelEn: 'Lessons',
        labelKo: '골프 레슨',
        href: '/hoc-golf',
        hidden: LESSONS_HIDDEN,
      },
      { label: 'Cà Phê Lotus', labelEn: 'Lotus Café', labelKo: '로터스 카페', href: '/ca-phe' },
      { label: 'Nhà hàng', labelEn: 'Restaurant', labelKo: '레스토랑', href: '/nha-hang' },
      { label: 'Khuyến mãi', labelEn: 'Offers', labelKo: '프로모션', href: '/khuyen-mai' },
    ],
  },
  {
    title: 'Thông tin',
    titleEn: 'Info',
    titleKo: '정보',
    items: [
      { label: 'Về chúng tôi', labelEn: 'About', labelKo: '회사 소개', href: '/about' },
      { label: 'Khám phá & tin tức', labelEn: 'News', labelKo: '뉴스', href: '/thu-vien' },
      { label: 'Câu hỏi thường gặp', labelEn: 'FAQ', labelKo: '자주 묻는 질문', href: '/faq' },
      { label: 'Liên hệ', labelEn: 'Contact', labelKo: '문의하기', href: '/contact' },
    ],
  },
]);
