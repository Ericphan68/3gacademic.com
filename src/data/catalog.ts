import { CAFE_INTRO, CAFE_MENU } from '@/data/cafe-menu';
import { RESTAURANT_INTRO, RESTAURANT_MENU } from '@/data/restaurant-menu';

/**
 * Danh mục dịch vụ của website (bản tối giản — một sân 9 hố):
 * gói chơi golf, gói học, thực đơn nhà hàng và khuyến mãi.
 *
 * Đây là DỮ LIỆU MẶC ĐỊNH. Admin sửa được toàn bộ ở /admin/catalog — bản đã
 * sửa lưu trong bảng SiteSetting (key 'catalog') và được ưu tiên dùng.
 * File này dùng được cả ở client lẫn server (không import code server).
 */

export type ServiceGroup = 'play' | 'lesson';

export interface ServiceItem {
  id: string;
  group: ServiceGroup;
  name: string;
  /** Giá mỗi người (đồng). 0 = "Liên hệ". */
  price: number;
  /** Đơn vị hiển thị sau giá, ví dụ "người", "vòng 9 hố". */
  unit: string;
  description: string;
  /** Thời lượng hiển thị (tuỳ chọn), ví dụ "2 – 2,5 giờ". */
  duration?: string;
  /** Làm nổi bật thẻ gói. */
  featured?: boolean;
  /** false = ẩn khỏi website và form đặt lịch. */
  visible: boolean;
}

export interface MenuItem {
  id: string;
  name: string;
  category: string;
  /** Giá số (đồng). 0 = "Liên hệ" nếu không có priceLabel. */
  price: number;
  /** Giá hiển thị nguyên văn, thay cho giá số: "289.000đ / 575.000đ", "450.000đ / kg", "Theo thời giá". */
  priceLabel?: string;
  /** Đơn vị dưới giá: "Phần", "Nồi", "Mẹt 4–6 khách", "Nhỏ / Lớn"… */
  unit?: string;
  description: string;
  image?: string;
  visible: boolean;
}

export interface Promo {
  id: string;
  title: string;
  description: string;
  /** Thời gian áp dụng hiển thị, ví dụ "Thứ 2 – Thứ 6, 06:00 – 09:00". */
  period: string;
  /** Ảnh poster khuyến mãi (tuỳ chọn). */
  image?: string;
  /** Nút trên thẻ: trang trong web (/...), https:// hoặc tel:... */
  link?: string;
  /** Ngày cuối còn hiện (YYYY-MM-DD, giờ Việt Nam); trống = luôn hiện. */
  until?: string;
  visible: boolean;
}

export interface Catalog {
  services: ServiceItem[];
  /** Thuê gậy — tính theo bộ, cộng thêm khi khách tick "Thuê gậy". */
  clubRental: { price: number; unit: string; description: string; visible: boolean };
  /** Quán cà phê — đồ uống (trang /ca-phe). */
  cafe: { intro: string; menu: MenuItem[] };
  restaurant: { intro: string; menu: MenuItem[] };
  promos: Promo[];
}

/** Mã dịch vụ đặc biệt trong form đặt lịch: đặt bàn nhà hàng (không tính giá trước). */
export const RESTAURANT_SERVICE_ID = 'nha-hang';

export const DEFAULT_CATALOG: Catalog = {
  services: [
    {
      id: 'bong-50',
      group: 'play',
      name: 'Gói 50 bóng tập',
      price: 80000,
      unit: 'người',
      description: 'Khởi động nhanh ở sân tập — phù hợp người mới hoặc tập ngắn trong giờ nghỉ.',
      visible: true,
    },
    {
      id: 'bong-100',
      group: 'play',
      name: 'Gói 100 bóng tập',
      price: 150000,
      unit: 'người',
      description: 'Tặng 01 lon bia hoặc 01 chai nước suối / cà phê / bánh giò / phần Fast Food.',
      featured: true,
      visible: true,
    },
    {
      id: 'ra-san-tee-dai',
      group: 'play',
      name: 'Ra sân 9 hố · Tee dài',
      price: 400000,
      unit: 'người / vòng',
      duration: '2 – 2,5 giờ',
      description: 'Chơi trọn một vòng 9 hố từ tee dài. Thêm vòng 9 hố: 150.000đ.',
      visible: true,
    },
    {
      id: 'ra-san-tee-ngan',
      group: 'play',
      name: 'Ra sân 9 hố · Tee ngắn (người mới)',
      price: 200000,
      unit: 'người / vòng',
      duration: '2 – 2,5 giờ',
      description: 'Một vòng 9 hố từ tee ngắn — nhẹ nhàng cho người mới. Thêm vòng 9 hố: 50.000đ.',
      visible: true,
    },
    {
      id: 'hoc-sgi',
      group: 'lesson',
      name: 'Học & trải nghiệm cùng HLV',
      price: 500000,
      unit: 'người',
      duration: '4 giờ',
      description:
        'HLV trưởng hướng dẫn theo nhóm từ cầm gậy, swing đến chơi thử mini golf. Có suất ăn nhẹ.',
      featured: true,
      visible: true,
    },
    {
      id: 'hoc-va-choi',
      group: 'lesson',
      name: 'Học và chơi (SGI & MSC)',
      price: 500000,
      unit: 'người',
      duration: '5 giờ',
      description: 'Học kỹ thuật rồi ra sân thi đấu ngay. Ưu tiên giờ thấp điểm 17:00 – 22:00.',
      visible: true,
    },
    {
      id: 'hoc-co-ban',
      group: 'lesson',
      name: 'Khoá cơ bản cho người mới',
      price: 0,
      unit: 'khoá',
      description:
        'Từ cách cầm gậy, tư thế đứng bóng đến cú swing hoàn chỉnh. Số buổi theo tiến độ của bạn.',
      visible: true,
    },
    {
      id: 'hoc-nhom',
      group: 'lesson',
      name: 'Học nhóm 2 – 4 người',
      price: 0,
      unit: 'nhóm',
      description:
        'Học cùng bạn bè, gia đình hoặc đồng nghiệp — vui hơn và tiết kiệm hơn học riêng.',
      visible: true,
    },
    {
      id: 'hoc-tre-em',
      group: 'lesson',
      name: 'Golf cho trẻ em',
      price: 0,
      unit: 'khoá',
      description: 'Lớp vui nhộn cho các bé, rèn sự tập trung, kiên nhẫn và vận động ngoài trời.',
      visible: true,
    },
    {
      id: 'hoc-ra-san',
      group: 'lesson',
      name: 'Kèm ra sân 9 hố',
      price: 0,
      unit: 'vòng',
      description:
        'Huấn luyện viên đi cùng bạn một vòng 9 hố, hướng dẫn luật chơi, cách tính điểm và chiến thuật.',
      visible: true,
    },
    {
      id: 'hoc-1-kem-1',
      group: 'lesson',
      name: 'Kèm riêng 1 kèm 1',
      price: 0,
      unit: 'buổi',
      description:
        'Lộ trình riêng theo trình độ và mục tiêu của bạn. Lotus sẽ gọi tư vấn và báo giá.',
      visible: true,
    },
  ],
  clubRental: {
    price: 100000,
    unit: 'bộ',
    description: 'Bộ gậy đầy đủ cho một người, nhân viên chọn theo chiều cao và tay thuận.',
    visible: true,
  },
  cafe: {
    intro: CAFE_INTRO,
    menu: CAFE_MENU,
  },
  restaurant: {
    intro: RESTAURANT_INTRO,
    menu: RESTAURANT_MENU,
  },
  promos: [
    {
      id: 'km-golf-night-2026',
      title: 'Lotus Golf Night — Golf thả ga, nướng mê say',
      description:
        'Đêm tiệc nướng BBQ và mini game putting có quà tặng. Đặt trước 799.000đ/người, không đặt trước 899.000đ/người. Khách không chơi golf 449.000đ/người, trẻ em dưới 1,3 m giảm 50%.',
      period: 'Thứ Ba 29/12/2026, 18:30 – 22:00',
      image: '/images/promos/lotus-golf-night-29-12.jpg',
      link: 'tel:0917999148',
      until: '2026-12-29',
      visible: true,
    },
    {
      id: 'km-dai-tiec-cuoi-nam',
      title: 'Đại tiệc cuối năm đón xuân 2027',
      description:
        'Bốn combo từ 599.000đ tại Lotus Restaurant cho tiệc gia đình, sinh nhật, thôi nôi, tất niên. Đặt tiệc theo nhóm được tặng món, giảm hóa đơn hoặc trang trí.',
      period: 'Đón xuân 2027',
      image: '/images/promos/dai-tiec-cuoi-nam.jpg',
      link: '/nha-hang#combo',
      visible: true,
    },
    {
      id: 'km-tet-duong-lich-2027',
      title: 'Tết Dương lịch: Lotus Golf vẫn mở cửa',
      description: 'Lotus Golf vẫn mở cửa đón khách ngày 01/01/2027. Hẹn gặp anh chị đầu năm!',
      period: 'Thứ Sáu 01/01/2027',
      image: '/images/promos/tet-duong-lich-2027.jpg',
      link: '/dat-lich',
      until: '2027-01-01',
      visible: true,
    },
    {
      id: 'km-thu-tu',
      title: 'Ngày Thứ Tư — 1 vòng 9 hố 200.000đ',
      description:
        'Mỗi thứ Tư, ra sân một vòng 9 hố chỉ 200.000đ/người. Thỏa sức chơi golf, lan tỏa niềm vui!',
      period: 'Thứ 4 hằng tuần, 09:00 – 15:00',
      image: '/images/promos/khuyen-mai-thu-tu.jpg',
      visible: true,
    },
    {
      id: 'km-gio-vang-luyen-tap',
      title: 'Giờ vàng luyện tập — 100 bóng 150.000đ',
      description:
        'Thứ 2 đến thứ 6, trong khung 09:00 – 15:00: gói 100 bóng tập chỉ 150.000đ. Ưu đãi tập luyện mỗi ngày.',
      period: 'Thứ 2 – Thứ 6, 09:00 – 15:00',
      image: '/images/promos/gio-vang-luyen-tap.jpg',
      visible: true,
    },
    // Chương trình mẫu cũ — tạm ẩn vì trùng tên "Giờ vàng"; bật lại trong Admin nếu cần.
    {
      id: 'km-gio-sang',
      title: 'Giờ vàng buổi sáng',
      description: 'Giảm 20% gói bóng tập khi đến trước 09:00.',
      period: 'Thứ 2 – Thứ 6, 06:00 – 09:00',
      visible: false,
    },
    {
      id: 'km-nhom-4',
      title: 'Đi nhóm 4 người',
      description: 'Nhóm từ 4 người ra sân 9 hố được tặng 1 lượt thuê gậy.',
      period: 'Áp dụng mọi ngày',
      visible: true,
    },
  ],
};

/** Hiển thị giá: 0 → "Liên hệ". */
export function priceText(price: number): string {
  if (!price) return 'Liên hệ';
  return `${new Intl.NumberFormat('vi-VN').format(price)}đ`;
}

/** Giá hiển thị của một món trong thực đơn. */
export function menuPriceText(item: Pick<MenuItem, 'price' | 'priceLabel'>): string {
  return item.priceLabel?.trim() || priceText(item.price);
}

export function visibleServices(catalog: Catalog, group?: ServiceGroup): ServiceItem[] {
  return catalog.services.filter((s) => s.visible && (!group || s.group === group));
}

export interface EstimateInput {
  serviceId: string;
  people: number;
  clubRental: boolean;
}

export interface Estimate {
  /** null = không tính trước (đặt bàn nhà hàng hoặc gói "Liên hệ"). */
  total: number | null;
  lines: { label: string; amount: number }[];
}

/** Tính tổng tạm tính — dùng chung cho form (client) và API (server). */
export function estimatePrice(catalog: Catalog, input: EstimateInput): Estimate {
  if (input.serviceId === RESTAURANT_SERVICE_ID) return { total: null, lines: [] };
  const service = catalog.services.find((s) => s.id === input.serviceId && s.visible);
  if (!service || !service.price) return { total: null, lines: [] };

  const people = Math.max(1, Math.floor(input.people));
  const lines = [{ label: `${service.name} × ${people}`, amount: service.price * people }];
  if (input.clubRental && catalog.clubRental.visible && catalog.clubRental.price > 0) {
    lines.push({
      label: `Thuê gậy × ${people} ${catalog.clubRental.unit}`,
      amount: catalog.clubRental.price * people,
    });
  }
  return { total: lines.reduce((sum, l) => sum + l.amount, 0), lines };
}

/** Khung giờ đặt lịch (mỗi 30 phút). */
export const TIME_SLOTS: string[] = Array.from({ length: (21 - 5) * 2 + 1 }, (_, i) => {
  const minutes = 5 * 60 + i * 30;
  return `${String(Math.floor(minutes / 60)).padStart(2, '0')}:${minutes % 60 === 0 ? '00' : '30'}`;
});
