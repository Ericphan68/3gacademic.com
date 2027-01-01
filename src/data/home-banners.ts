import { MEDIA } from '@/constants/media';
import { CONTACT } from '@/constants/site';

/**
 * Banner trang chủ: 1 banner lớn trượt (4–5 slide) + 4 banner nhỏ bên dưới.
 * Đây là DỮ LIỆU MẶC ĐỊNH. Admin sửa ở /admin/banners — bản đã sửa lưu trong
 * bảng SiteSetting (key 'homeBanners') và được ưu tiên dùng.
 */

export interface HeroSlide {
  id: string;
  /** Ảnh nền — đường dẫn /images/... hoặc ảnh tải lên (/api/media/...). */
  image: string;
  /** Để trống tiêu đề nếu ảnh đã thiết kế sẵn chữ — khi đó cả banner bấm được. */
  title: string;
  subtitle: string;
  buttonText: string;
  link: string;
  /** Ngày cuối còn hiện (YYYY-MM-DD, giờ Việt Nam); trống = luôn hiện. */
  until?: string;
  visible: boolean;
}

export interface PromoTile {
  id: string;
  image: string;
  title: string;
  /** Dòng nhỏ phía trên tiêu đề, ví dụ "Khuyến mãi", "Tin tức". */
  label: string;
  link: string;
  visible: boolean;
}

export interface HomeBanners {
  slides: HeroSlide[];
  tiles: PromoTile[];
}

export const MAX_SLIDES = 10;
export const TILE_COUNT = 4;

export const DEFAULT_HOME_BANNERS: HomeBanners = {
  slides: [
    {
      // Banner năm mới (đã có chữ) thay cho banner địa chỉ ở vị trí đầu, theo yêu cầu 30/12/2026.
      id: 'slide-chao-mung-2027',
      image: MEDIA.lotus.newYear2027Banner,
      title: '',
      subtitle: 'Lotus Golf — Chào mừng 2027. Xem ưu đãi',
      buttonText: '',
      link: '/khuyen-mai',
      visible: true,
    },
    {
      // Banner "Golf Night & BBQ" (đã có chữ) — thêm theo yêu cầu 01/01/2027.
      id: 'slide-golf-night-bbq',
      image: MEDIA.lotus.golfNightBbqBanner,
      title: '',
      subtitle:
        'Golf Night & BBQ — Thứ Ba & Thứ Sáu, 18:00–22:00. Đăng ký trước. Nướng thả ga, chơi thoải mái. Hotline 0917 999 148',
      buttonText: '',
      link: '/khuyen-mai',
      visible: true,
    },
    {
      // Ảnh đã có sẵn chữ địa chỉ → để trống tiêu đề: hiện trọn ảnh, cả banner bấm được.
      id: 'slide-dia-chi',
      image: MEDIA.lotus.addressBanner,
      title: '',
      subtitle: 'Lotus Golf — Số 9 Liên Phường, Bình Trưng, TP. Hồ Chí Minh. Xem đường đi',
      buttonText: '',
      // Bấm banner địa chỉ → mở thẳng Google Maps (điện thoại tự bật ứng dụng Maps).
      link: CONTACT.mapUrl,
      // Tạm ẩn từ 30/12/2026: banner "Chào mừng 2027" thay vào vị trí này.
      visible: false,
    },
    {
      id: 'slide-san-9-ho',
      image: MEDIA.hero.home,
      title: 'Sân golf 9 hố giữa thành phố',
      subtitle: 'Tập bóng, ra sân, học golf — đặt lịch trong một phút, thanh toán tại quầy.',
      buttonText: 'Đặt lịch ngay',
      link: '/dat-lich',
      // Ẩn theo yêu cầu (30/12/2026); bật lại trong Admin → Banner trang chủ nếu cần.
      visible: false,
    },
    {
      id: 'slide-hoc-golf',
      image: MEDIA.hero.academy,
      title: 'Học golf từ con số 0',
      subtitle: 'Huấn luyện viên hướng dẫn từ cách cầm gậy đến khi bạn tự tin ra sân.',
      buttonText: 'Xem gói học',
      link: '/hoc-golf',
      // Ẩn cùng mục Học golf trên menu (30/12/2026).
      visible: false,
    },
    {
      id: 'slide-thue-gay',
      image: MEDIA.facility['driving-range'],
      title: 'Không cần mang gậy',
      subtitle: 'Thuê bộ gậy đầy đủ ngay tại sân — chỉ cần đến và chơi.',
      buttonText: 'Xem bảng giá',
      link: '/choi-golf',
      // Ẩn theo yêu cầu 30/12/2026: bỏ slide "Không cần mang gậy" khỏi trang chủ.
      visible: false,
    },
    {
      // Banner nhà hàng (logo Lotus Restaurant, đầm sen) → để trống tiêu đề: hiện trọn ảnh, cả banner bấm được.
      id: 'slide-nha-hang',
      image: MEDIA.restaurant.banner,
      title: '',
      subtitle:
        'Lotus Restaurant — Nhà hàng chòi lá trên đầm sen, ngay cạnh sân golf. Xem thực đơn',
      buttonText: '',
      link: '/nha-hang',
      visible: true,
    },
    {
      id: 'slide-khuyen-mai',
      image: MEDIA.hero.membership,
      title: 'Ưu đãi đang áp dụng',
      subtitle: 'Xem các chương trình khuyến mãi mới nhất của Lotus Golf.',
      buttonText: 'Xem khuyến mãi',
      link: '/khuyen-mai',
      visible: true,
    },
  ],
  tiles: [
    // Poster khuyến mãi đã có chữ → để trống nhãn & tiêu đề: ảnh phủ kín khung 3:2, không phủ chữ.
    {
      id: 'tile-1',
      image: '/images/promos/khuyen-mai-thu-tu.jpg',
      label: '',
      title: '',
      link: '/khuyen-mai',
      visible: true,
    },
    {
      id: 'tile-2',
      image: '/images/promos/gio-vang-luyen-tap.jpg',
      label: '',
      title: '',
      link: '/khuyen-mai',
      visible: true,
    },
    {
      id: 'tile-3',
      image: MEDIA.facility.academy,
      label: 'Học golf',
      title: 'Lớp cho người mới bắt đầu',
      link: '/hoc-golf',
      visible: true,
    },
    {
      id: 'tile-4',
      image: MEDIA.restaurant.lakeTerrace,
      label: 'Nhà hàng',
      title: 'Đặt tiệc & sự kiện',
      link: '/nha-hang#dat-ban',
      visible: true,
    },
  ],
};

/** Ảnh tải lên (/api/media/...) không qua bộ tối ưu ảnh của Next. */
export const isUploadedImage = (src: string) => src.startsWith('/api/') || /^https?:\/\//.test(src);
