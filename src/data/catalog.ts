import { CAFE_INTRO, CAFE_MENU } from '@/data/cafe-menu';
import { RESTAURANT_INTRO, RESTAURANT_MENU } from '@/data/restaurant-menu';

/**
 * Danh mục dịch vụ của website (bản tối giản — một sân 9 hố):
 * gói chơi golf, gói hội viên, gói học, thực đơn nhà hàng và khuyến mãi.
 *
 * Đây là DỮ LIỆU MẶC ĐỊNH. Admin sửa được toàn bộ ở /admin/catalog — bản đã
 * sửa lưu trong bảng SiteSetting (key 'catalog') và được ưu tiên dùng.
 * File này dùng được cả ở client lẫn server (không import code server).
 */

/** play = chơi golf, lesson = học golf, member = gói hội viên (mua tại quầy, không đặt lịch). */
export type ServiceGroup = 'play' | 'lesson' | 'member';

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
  /** Ưu đãi nhóm: đi đủ N người thì 1 người không tính tiền (ví dụ 4 = đi 4 tính 3). */
  freeEvery?: number;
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
    // ---- Bảng giá dịch vụ golf — giá bóng tập và giá sân theo khung giờ (cập nhật 01/2027)
    {
      id: 'bong-50',
      group: 'play',
      name: 'Gói 50 bóng tập',
      price: 100000,
      unit: 'người',
      description: 'Khởi động nhanh ở sân tập — phù hợp người mới hoặc tập ngắn trong giờ nghỉ.',
      visible: true,
    },
    {
      id: 'bong-100',
      group: 'play',
      name: 'Gói 100 bóng tập · 6h – 9h',
      price: 200000,
      unit: 'người',
      duration: '06:00 – 09:00',
      description:
        'Tập sáng sớm cho mát. Đủ thời gian luyện đều các gậy, từ wedge, gậy sắt đến driver.',
      visible: true,
    },
    {
      id: 'bong-100-gio-vang',
      group: 'play',
      name: 'Gói 100 bóng tập · 9h – 15h',
      price: 150000,
      unit: 'người',
      duration: '09:00 – 15:00',
      description: 'Giá êm nhất ngày, luyện swing thả ga.',
      featured: true,
      visible: true,
    },
    {
      id: 'bong-100-chieu',
      group: 'play',
      name: 'Gói 100 bóng tập · 15h – 20h',
      price: 200000,
      unit: 'người',
      duration: '15:00 – 20:00',
      description: 'Tập buổi chiều và sau giờ làm.',
      visible: true,
    },
    {
      id: 'the-1000-bong',
      group: 'play',
      name: 'Thẻ 1.000 bóng',
      price: 2000000,
      unit: 'thẻ',
      description: '1.000 bóng tập tại sân tập. Tặng 01 vòng golf 9 hố.',
      visible: true,
    },
    {
      id: 'ra-san-sang',
      group: 'play',
      name: 'Ra sân 9 hố · 6h – 9h',
      price: 350000,
      unit: 'người / vòng',
      duration: '06:00 – 09:00 · Thứ 2 – Thứ 6',
      description: 'Một vòng 9 hố buổi sáng ngày thường. Từ vòng 2 trong ngày: phụ thu 200.000đ.',
      visible: true,
    },
    {
      id: 'ra-san-gio-vang',
      group: 'play',
      name: 'Ra sân 9 hố · 9h – 15h',
      price: 300000,
      unit: 'người / vòng',
      duration: '09:00 – 15:00 · Thứ 2 – Thứ 6',
      description:
        'Giá tốt nhất ngày cho một vòng 9 hố ngày thường. Từ vòng 2 trong ngày: phụ thu 200.000đ.',
      featured: true,
      visible: true,
    },
    {
      id: 'ra-san-ngay-thuong',
      group: 'play',
      name: 'Ra sân 9 hố · 15h – 22h',
      price: 400000,
      unit: 'người / vòng',
      duration: '15:00 – 22:00 · Thứ 2 – Thứ 6',
      description:
        'Một vòng 9 hố buổi chiều và buổi tối, sân lên đèn đến 22:00. Từ vòng 2 trong ngày: phụ thu 200.000đ.',
      visible: true,
    },
    {
      id: 'ra-san-cuoi-tuan',
      group: 'play',
      name: 'Ra sân 9 hố · Thứ 7 – Chủ nhật',
      price: 500000,
      unit: 'người / vòng',
      duration: 'Cả ngày Thứ 7, Chủ nhật',
      description:
        'Một vòng 9 hố cuối tuần, áp dụng mọi khung giờ. Từ vòng 2 trong ngày: phụ thu 200.000đ.',
      visible: true,
    },
    {
      id: 'golden-hour',
      group: 'play',
      name: 'Golden Hour · Giờ vàng',
      price: 350000,
      unit: 'người',
      duration: '09:00 – 14:00 · Thứ 2 – Thứ 6',
      description: '1 vòng golf 9 hố + 50 bóng tập. Đi 4 người chỉ tính tiền 3: 1.050.000đ/nhóm.',
      freeEvery: 4,
      // Ngưng theo bảng giá khung giờ 01/2027 (9h – 15h ra sân 300.000đ). Bật lại trong Admin nếu mở lại.
      visible: false,
    },
    {
      id: 'ra-san-tee-ngan',
      group: 'play',
      name: 'Ra sân 9 hố · Tee ngắn (người mới)',
      price: 200000,
      unit: 'người / vòng',
      duration: '2 – 2,5 giờ',
      description: 'Một vòng 9 hố từ tee ngắn — nhẹ nhàng cho người mới. Thêm vòng 9 hố: 50.000đ.',
      // Không có trong bảng giá từ 15/11/2026 — tạm ẩn, bật lại trong Admin nếu mở lại.
      visible: false,
    },

    // ---- Gói hội viên: mua tại quầy, không đặt qua form đặt lịch.
    {
      id: 'combo-10',
      group: 'member',
      name: 'Combo 10 buổi',
      price: 3500000,
      unit: 'gói',
      duration: 'Thời hạn 45 ngày',
      description: 'Gói 10 buổi.',
      visible: true,
    },
    {
      id: 'combo-15',
      group: 'member',
      name: 'Combo 15 buổi',
      price: 5250000,
      unit: 'gói',
      duration: 'Thời hạn 60 ngày',
      description: 'Mua 15 tặng 2 (tổng 17 buổi).',
      visible: true,
    },
    {
      id: 'member-20',
      group: 'member',
      name: 'Member 20 buổi',
      price: 7000000,
      unit: 'gói',
      duration: 'Thời hạn 75 ngày',
      description: 'Mua 20 tặng 3 (tổng 23 buổi).',
      visible: true,
    },
    {
      id: 'member-30',
      group: 'member',
      name: 'Member 30 buổi',
      price: 10500000,
      unit: 'gói',
      duration: 'Thời hạn 90 ngày',
      description: 'Mua 30 tặng 5 (tổng 35 buổi).',
      visible: true,
    },
    {
      id: 'member-vip',
      group: 'member',
      name: 'Member VIP',
      price: 8500000,
      unit: 'gói',
      description: '1 vòng golf 9 hố mỗi ngày, 50 bóng tập mỗi ngày, ưu tiên tee-time.',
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
    price: 200000,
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
      id: 'km-golf-night-bbq',
      title: 'Golf Night & BBQ — Golf thả ga, nướng mê say',
      description:
        'Nướng thả ga, chơi thoải mái dưới ánh đèn sân golf. Đặt trước 799.000đ/người, không đặt trước 899.000đ/người. Khách không chơi golf 449.000đ/người, trẻ em dưới 1,3 m giảm 50%. Nhớ đăng ký trước để bếp lên đồ nóng hổi!',
      period: 'Thứ Ba & Thứ Sáu, 18:00 – 22:00',
      // Poster "Lotus Golf Night — Golf thả ga, nướng mê say" bản xuân 2027, khổ ngang (giá khớp nội dung thẻ, 30/12/2026).
      image: '/images/promos/lotus-golf-night-xuan-2027-ngang.jpg',
      link: 'tel:0917999148',
      visible: true,
    },
    {
      // Poster "Bảng giá sân Lotus Golf — Chào đón Năm Mới 2027" (giá khớp bảng giá trên web, 30/12/2026).
      id: 'km-uu-dai-xuan-2027',
      title: 'Ưu đãi Xuân 2027 — Golf & Ẩm thực',
      description:
        'Chào đón Năm Mới 2027 với bảng giá sân Lotus Golf: bóng tập từ 150.000đ/100 bóng, sân 9 hố từ 300.000đ. Ưu đãi đặc biệt khi kết hợp golf và ẩm thực tại Lotus Restaurant. Golf Night & BBQ Thứ Ba & Thứ Sáu, 18:00 – 22:00 (đăng ký trước).',
      period: 'Xuân 2027 · Đặt sân qua điện thoại, Zalo',
      image: '/images/promos/bang-gia-nam-moi-2027-ngang.jpg',
      link: '/choi-golf#bang-gia',
      visible: true,
    },
    {
      id: 'km-golf-night',
      title: 'Golf Night — Sân lên đèn mỗi đêm',
      description:
        'Từ Thứ Hai đến Chủ nhật, sân lên đèn mỗi đêm: chơi tự do, ăn tự lo. Golfer được tặng mã giảm 10% tại Lotus Restaurant.',
      period: 'Mỗi tối, Thứ 2 – Chủ nhật',
      link: '/choi-golf#ra-san-ngay-thuong',
      visible: true,
    },
    {
      id: 'km-combo-golf-am-thuc',
      title: 'Combo Golf & Ẩm thực — 1.399.000đ/4 khách',
      description:
        '4 golfer chơi 9 hố sân Lotus và 1 bàn tiệc 4 món theo set menu: gỏi ngó sen tôm thịt, cá lóc nướng trui, chả giò sen, lẩu bắp bò nhúng mẻ.',
      period: 'Nhóm 4 khách · Gọi đặt trước',
      image: '/images/promos/combo-golf-am-thuc.jpg',
      link: 'tel:0917999148',
      visible: true,
    },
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
        'Bốn combo từ 299.000đ tại Lotus Restaurant cho tiệc gia đình, sinh nhật, thôi nôi, tất niên. Đặt tiệc theo nhóm được tặng món, giảm hóa đơn hoặc trang trí.',
      period: 'Đón xuân 2027',
      image: '/images/promos/dai-tiec-cuoi-nam-2027-1.jpg',
      link: '/nha-hang#combo',
      visible: true,
    },
    {
      id: 'km-dai-tiec-theo-nhom',
      title: 'Đặt tiệc theo nhóm — Combo 03, Combo 04 và quà tặng',
      description:
        'Combo 03 699.000đ, Combo 04 799.000đ. Dưới 10 khách tặng món hoặc thức uống; trên 10 khách tặng món và giảm hóa đơn; trên 20 khách tặng trang trí backdrop; trên 30 khách tặng trang trí và giảm hóa đơn; trên 50 khách tặng trang trí và âm thanh.',
      period: 'Đón xuân 2027 · Lotus Restaurant',
      image: '/images/promos/dai-tiec-cuoi-nam-2027-2.jpg',
      link: 'tel:0917999148',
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
      // Bỏ khỏi trang theo yêu cầu 30/12/2026.
      visible: false,
    },
    {
      id: 'km-golden-hour',
      title: 'Golden Hour — Ưu đãi giờ vàng',
      description:
        '1 vòng golf 9 hố + 50 bóng tập chỉ 350.000đ/người. Đi 4 người chỉ tính tiền 3: 1.050.000đ/nhóm.',
      period: 'Thứ 2 – Thứ 6, 09:00 – 14:00',
      link: '/choi-golf#golden-hour',
      // Tạm ẩn khỏi trang Khuyến mãi (30/12/2026). Gói Golden Hour vẫn có trong bảng giá Chơi golf.
      visible: false,
    },
    {
      id: 'km-thu-tu',
      title: 'Ngày Thứ Tư — 1 vòng 9 hố 200.000đ',
      description:
        'Mỗi thứ Tư, ra sân một vòng 9 hố chỉ 200.000đ/người. Thỏa sức chơi golf, lan tỏa niềm vui!',
      period: 'Thứ 4 hằng tuần, 09:00 – 15:00',
      image: '/images/promos/ngay-thu-tu-2027.jpg',
      // Bỏ khỏi trang theo yêu cầu 30/12/2026.
      visible: false,
    },
    {
      id: 'km-gio-vang-luyen-tap',
      title: 'Giờ vàng luyện tập — 100 bóng 150.000đ',
      description:
        'Thứ 2 đến thứ 6, trong khung 09:00 – 15:00: gói 100 bóng tập chỉ 150.000đ. Ưu đãi tập luyện mỗi ngày.',
      period: 'Thứ 2 – Thứ 6, 09:00 – 15:00',
      image: '/images/promos/gio-vang-luyen-tap.jpg',
      // Bỏ khỏi trang theo yêu cầu 30/12/2026.
      visible: false,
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
      // Chương trình mẫu, không có trong bảng giá từ 15/11/2026.
      visible: false,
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
  // Gói hội viên mua tại quầy, không tính qua form đặt lịch.
  if (!service || !service.price || service.group === 'member') return { total: null, lines: [] };

  const people = Math.max(1, Math.floor(input.people));
  const lines = [{ label: `${service.name} × ${people}`, amount: service.price * people }];
  const every = service.freeEvery ?? 0;
  const free = every > 1 ? Math.floor(people / every) : 0;
  if (free) {
    lines.push({
      label: `Đi ${every} người tính tiền ${every - 1} (miễn ${free} người)`,
      amount: -service.price * free,
    });
  }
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
