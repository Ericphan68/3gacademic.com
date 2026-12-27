import { MEDIA } from '@/constants/media';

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

export const MAX_SLIDES = 6;
export const TILE_COUNT = 4;

export const DEFAULT_HOME_BANNERS: HomeBanners = {
  slides: [
    {
      id: 'slide-san-9-ho',
      image: MEDIA.hero.home,
      title: 'Sân golf 9 hố giữa thành phố',
      subtitle: 'Tập bóng, ra sân, học golf — đặt lịch trong một phút, thanh toán tại quầy.',
      buttonText: 'Đặt lịch ngay',
      link: '/dat-lich',
      visible: true,
    },
    {
      id: 'slide-hoc-golf',
      image: MEDIA.hero.academy,
      title: 'Học golf từ con số 0',
      subtitle: 'Huấn luyện viên hướng dẫn từ cách cầm gậy đến khi bạn tự tin ra sân.',
      buttonText: 'Xem gói học',
      link: '/hoc-golf',
      visible: true,
    },
    {
      id: 'slide-thue-gay',
      image: MEDIA.facility['driving-range'],
      title: 'Không cần mang gậy',
      subtitle: 'Thuê bộ gậy đầy đủ ngay tại sân — chỉ cần đến và chơi.',
      buttonText: 'Xem bảng giá',
      link: '/choi-golf',
      visible: true,
    },
    {
      id: 'slide-nha-hang',
      image: MEDIA.hero.lounge,
      title: 'Nhà hàng ngay cạnh sân',
      subtitle: 'Bữa trưa sau vòng golf, tiệc sinh nhật, liên hoan công ty.',
      buttonText: 'Đặt bàn',
      link: '/nha-hang#dat-ban',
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
