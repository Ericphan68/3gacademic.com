/**
 * Registry ảnh tập trung.
 *
 * Toàn bộ component tham chiếu ảnh qua object này, không hard-code đường dẫn.
 * Khi có ảnh thật: thay giá trị bên dưới bằng URL CDN (nhớ thêm host vào
 * `images.remotePatterns` trong next.config.ts) hoặc ghi đè file trong
 * /public/images với cùng tên.
 */
const LOTUS = {
  lakeGolfers: '/images/lotus/ho-sen-va-golfer.jpg',
  putting: '/images/lotus/choi-putting.jpg',
  puttingWide: '/images/lotus/choi-putting-ngang.jpg',
  range: '/images/lotus/san-tap-ben-ho.jpg',
  restaurantDeck: '/images/lotus/nha-hang-ben-dam-sen.jpg',
  course: '/images/lotus/mat-san-co.jpg',
  courseWide: '/images/lotus/mat-san-co-ngang.jpg',
  practice: '/images/lotus/tap-gay-tren-co.jpg',
  practiceWide: '/images/lotus/tap-gay-tren-co-ngang.jpg',
  hutTable: '/images/lotus/ban-go-trong-choi-sen.jpg',
  hutChairs: '/images/lotus/ghe-may-trong-choi-sen.jpg',
  hutBridge: '/images/lotus/choi-sen-cau-go.jpg',
  lotusFlower: '/images/lotus/hoa-sen.jpg',
  gardenWalk: '/images/lotus/loi-di-khuon-vien.jpg',
  lotusPair: '/images/lotus/hai-bong-sen.jpg',
  addressCard: '/images/lotus/dia-chi-lien-phuong.jpg',
  /** Banner trang chủ: địa chỉ Số 9 Liên Phường, khổ ngang 3:1, đã có chữ sẵn (ảnh 30/12/2026). */
  addressBanner: '/images/lotus/banner-dia-chi.jpg',
  /** Banner chúc mừng năm mới "Chào mừng 2027", khổ 3:1, đã có chữ, không logo (thay 30/12/2026). */
  newYear2027Banner: '/images/lotus/banner-chao-mung-2027-v2.jpg',
  /** Banner "Golf Night & BBQ" (đã có chữ, 2000×762) — slide trang chủ. */
  golfNightBbqBanner: '/images/lotus/banner-golf-night-bbq-v2.jpg',
  /** Banner trang Cà phê: sảnh café tầng trên, bảng hiệu Lotus Golf, khổ 3:1 (ảnh 30/12/2026). */
  cafeBanner: '/images/lotus/banner-cafe.jpg',
  /** Banner trang Chơi golf: ba golfer trên green lúc hoàng hôn, khổ 3:1 (ảnh 30/12/2026). */
  playBanner: '/images/lotus/banner-choi-golf.jpg',
  /** Banner đầu trang Chơi golf: "Chào năm mới 2027" (2000×1125). */
  playBanner2027: '/images/lotus/banner-choi-golf-2027.jpg',
  /** Banner trang Khuyến mãi: nữ golfer kéo xe gậy trên fairway, khổ 3:1 (ảnh 30/12/2026). */
  offersBanner: '/images/lotus/banner-khuyen-mai.jpg',
  /** Banner trang Liên hệ: "Hẹn gặp bạn trên sân golf", bóng và gậy putter, đã có chữ và hotline, khổ 3:1 (bản mới 30/12/2026). */
  contactBanner: '/images/lotus/banner-lien-he-v2.jpg',
  /** Banner trang Khám phá & tin tức: gậy driver chạm bóng trên tee, đã có chữ sẵn, khổ 3:1 (bản mới 30/12/2026). */
  discoverBanner: '/images/lotus/banner-kham-pha-v2.jpg',
  /** Hai nữ golfer trên sân, một người đang swing (ảnh 30/12/2026, dọc 4:5). */
  ladiesSwing: '/images/lotus/hai-nu-golfer.jpg',
  /** Golfer nam vung gậy lúc hoàng hôn, phía sau là Landmark 81 (1920×1080). */
  golferSunset: '/images/lotus/golfer-nam-hoang-hon.jpg',
  /** Cảnh Golf Night: tiệc nướng, golfer dưới đèn sân, cắt từ poster 29/12 (bỏ phần chữ, 1240×1440). */
  golfNight: '/images/lotus/golf-night-canh-dem.jpg',
  /** Sân tập mái che bên hồ, hai golfer trên thảm tập, ảnh chụp thật (1200×1600, thay ảnh hoàng hôn 30/12/2026). */
  rangeSunset: '/images/lotus/san-tap-mai-che-hai-golfer.jpg',
  /** Sơ đồ 3D sân 9 hố Lotus Golf, hố 1–9 và mũi tên hướng đánh (758×1208, ảnh 30/12/2026). */
  courseMap: '/images/lotus/so-do-san-9-ho.jpg',
} as const;

export const MEDIA = {
  /** Ảnh chụp tại Lotus Golf (kho gốc: assets/bo-anh-lotus). Các bản "Wide" có phần nền do AI mở rộng. */
  lotus: LOTUS,
  /** Ảnh thật Lotus Restaurant — Vườn Ẩm Thực Cánh Đồng Sen. */
  restaurant: {
    pond: '/images/restaurant/ho-sen-choi-la.jpg',
    gardenPath: '/images/restaurant/loi-di-san-vuon.jpg',
    lakeTerrace: '/images/restaurant/ban-tiec-ben-ho-sen.jpg',
    eveningPath: '/images/restaurant/loi-di-len-den.jpg',
    eveningGarden: '/images/restaurant/san-vuon-buoi-toi.jpg',
    partyMenu: '/images/restaurant/thuc-don-tiec.jpg',
    /** Sân hiên bên đầm sen lúc chiều tối (ảnh 30/12/2026). */
    terraceEvening: '/images/restaurant/san-hien-buoi-toi.jpg',
    /** Banner trang chủ "Hương vị Việt bên hồ sen" — đã có chữ sẵn (ảnh 30/12/2026, 2000×817). */
    /** Banner nhà hàng 2000×667: logo Lotus Restaurant, chòi lá trên đầm sen (thay 01/01/2027). */
    banner: '/images/restaurant/banner-nha-hang-ho-sen-2027.jpg',
    /** Nhóm nữ golfer nâng ly bên bàn tiệc (ảnh 30/12/2026). */
    golfersToast: '/images/restaurant/golfer-nang-ly.jpg',
  },
  hero: {
    home: LOTUS.lakeGolfers,
    academy: LOTUS.puttingWide,
    corporate: '/images/hero-corporate.jpg',
    tour: '/images/hero-tour.jpg',
    events: LOTUS.lakeGolfers,
    membership: LOTUS.courseWide,
    about: LOTUS.lotusFlower,
    lounge: LOTUS.restaurantDeck,
    contact: LOTUS.gardenWalk,
    auth: '/images/hero-auth.jpg',
  },
  facility: {
    'driving-range': LOTUS.range,
    'putting-green': LOTUS.putting,
    'short-game': LOTUS.practice,
    'private-bay': LOTUS.range,
    'vip-area': '/images/facility-vip-area.jpg',
    lounge: LOTUS.hutChairs,
    academy: LOTUS.practiceWide,
    networking: LOTUS.hutTable,
  },
  section: {
    serviceCulture: '/images/service-culture.jpg',
    appBackdrop: '/images/app-backdrop.jpg',
    testimonial: '/images/testimonial-bg.jpg',
  },
  ogDefault: '/images/lotus/og-lotus-golf.jpg',
  logoMark: '/lotus-mark.svg',
} as const;

/** Gallery 3 ảnh cho mỗi gói trải nghiệm. */
export function experienceGallery(slug: string): string[] {
  return [1, 2, 3].map((n) => `/images/experience/${slug}-${n}.jpg`);
}

export function coachAvatar(index: number): string {
  return `/images/coaches/coach-${index}.jpg`;
}

export function eventBanner(index: number): string {
  return `/images/events/event-${index}.jpg`;
}

export function fnbImage(index: number): string {
  return `/images/food/item-${index}.jpg`;
}

export function tourImage(index: number): string {
  return `/images/tours/tour-${index}.jpg`;
}

export function corporateImage(index: number): string {
  return `/images/corporate/pkg-${index}.jpg`;
}

export function academyImage(index: number): string {
  return `/images/academy/program-${index}.jpg`;
}

export function membershipImage(tier: string): string {
  return `/images/membership/${tier}.jpg`;
}

export function voucherImage(category: string): string {
  return `/images/vouchers/${category}.jpg`;
}

/**
 * Blur placeholder dùng chung — tránh nhấp nháy khi ảnh tải.
 * SVG 8x6 màu navy nhạt, mã hoá sẵn base64 để dùng được cả trên client.
 */
export const BLUR_DATA_URL =
  'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI4IiBoZWlnaHQ9IjYiPjxyZWN0IHdpZHRoPSI4IiBoZWlnaHQ9IjYiIGZpbGw9IiMxYjNkNTIiLz48L3N2Zz4=';
