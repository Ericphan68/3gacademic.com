import type { MenuItem } from '@/data/catalog';
import { fnbImage } from '@/constants/media';
import { buildMenu, withImages, type MenuRow } from '@/data/menu-builder';

/**
 * Thực đơn Cà Phê Lotus — Club House & Golf Bar.
 * Nhập từ file "1 MENU LOTUS GOLF.docx" (bản 12/2026). Đồ uống xếp trước, đồ ăn sau.
 * Dữ liệu MẶC ĐỊNH — Admin → Dịch vụ & giá sửa được từng món.
 */

export const CAFE_INTRO =
  'Club House & Golf Bar của Lotus Golf — cà phê Ý Lavazza, cà phê Việt, nước ép, sinh tố, điểm tâm sáng cho golfer và món nhắm Golf Bar. Phục vụ tại Club House, khu sân tập và khu vườn hồ sen.';

/** Ghi chú hiển thị dưới thực đơn. */
export const CAFE_MENU_NOTES = [
  'Điểm tâm sáng phục vụ 06:00 – 10:30, tặng kèm trà sen.',
  'Món nhắm Golf Bar phục vụ 10:30 – 22:00.',
  'Đơn giá chưa bao gồm VAT. Vui lòng báo nhân viên nếu bạn có yêu cầu về khẩu vị hoặc dị ứng thực phẩm.',
];

const MENU: Record<string, MenuRow[]> = {
  'Cà phê Ý Lavazza': [
    ['Doppio Espresso (double shot)', 55_000, 'Ly'],
    ['Americano / Long Black (nóng / đá)', 65_000, 'Ly'],
    ['Cappuccino (nóng / đá)', 75_000, 'Ly'],
    ['Espresso Tonic', 75_000, 'Ly', 'Espresso Lavazza và Schweppes Tonic.'],
    ['Caffè Latte (nóng / đá)', 85_000, 'Ly'],
  ],
  'Cà phê Việt Nam': [
    ['Cà phê đen (nóng / đá)', 40_000, 'Ly'],
    ['Cà phê sữa đá', 45_000, 'Ly'],
    ['Bạc sỉu (nóng / đá)', 45_000, 'Ly'],
    ['Sữa tươi cà phê', 45_000, 'Ly', 'Sữa tươi với espresso.'],
  ],
  'Nước ép & detox': [
    ['Nước dừa tươi lạnh', 45_000, 'Trái'],
    ['Nước ép trái cây tươi (dưa hấu / thơm / ổi / cà rốt)', 55_000, 'Ly'],
    ['Nước ép cam tươi', 60_000, 'Ly'],
    ['Nước ép táo tươi', 60_000, 'Ly'],
    ['Lotus Detox Mix', 70_000, 'Ly', 'Thơm – táo – cần tây hoặc cam – cà rốt – gừng.'],
  ],
  'Sinh tố': [
    ['Sinh tố dừa', 55_000, 'Ly'],
    ['Sinh tố xoài / sapôchê', 60_000, 'Ly'],
    ['Sinh tố bơ sáp / dâu tây', 65_000, 'Ly'],
  ],
  'Nước giải khát': [
    ['Nước suối', 25_000, 'Chai'],
    [
      'Nước ngọt & soda (Coca-Cola / Zero / Pepsi / 7Up / Sprite / Fanta / Soda Schweppes)',
      30_000,
      'Lon',
    ],
    ['Nước bù điện giải Revive', 30_000, 'Chai'],
    ['Red Bull', 35_000, 'Lon'],
    ['Nước khoáng có ga Perrier', 65_000, 'Chai'],
  ],
  'Bia & cocktail': [
    ['Heineken chai lùn 250ml / Heineken Silver / Heineken 0.0', 40_000, 'Chai / Lon'],
    ['Budweiser', 40_000, 'Chai / Lon'],
    ['Heineken chai cao 330ml', 45_000, 'Chai'],
    ['Corona Extra', 60_000, 'Chai', 'Phục vụ kèm chanh tươi.'],
    ['Hoegaarden (White / Rosée)', 60_000, 'Chai', 'Ướp lạnh.'],
    ['Espresso Martini', 145_000, 'Ly', 'Espresso Lavazza, vodka và Kahlúa.'],
  ],
  'Điểm tâm sáng · Món nước': [
    [
      'Phở bò Úc tái nạm / bắp hoa',
      95_000,
      'Tô',
      'Nước dùng ninh xương ống bò trong thanh, thơm thảo mộc tự nhiên, thịt bò Úc tươi thái lát mỏng.',
    ],
    [
      'Hủ tiếu / mì hải sản tươi',
      95_000,
      'Tô',
      'Tôm sú tươi, mực ống giòn ngọt cùng nước dùng xương hầm củ cải thanh nhẹ, ít dầu mỡ.',
    ],
    [
      'Miến / phở gà ta thả vườn',
      85_000,
      'Tô',
      'Gà ta thả vườn thịt chắc da giòn, thơm lá chanh, nước dùng ngọt tự nhiên, nhẹ bụng trước giờ lên sân.',
    ],
  ],
  'Điểm tâm sáng · Bánh mì chảo & kiểu Âu': [
    [
      'Bò kho & bánh mì nướng giòn',
      90_000,
      'Phần',
      'Nạm gầu bò tươi hầm mềm thơm sả quế, dùng kèm bánh mì đặc ruột nướng nóng giòn.',
    ],
    [
      'Bánh mì chảo xíu mại trứng ốp la',
      85_000,
      'Phần',
      'Chảo gang nóng gồm xíu mại thịt nạc dăm giã tay, trứng ốp la lòng đào, patê gan và bánh mì nóng.',
    ],
    [
      'Bánh mì chảo cá mòi xốt cà',
      85_000,
      'Phần',
      'Cá mòi xốt cà chua hành tây nóng hổi kèm trứng ốp la và bánh mì nướng kiểu Sài Gòn xưa.',
    ],
    [
      'Điểm tâm kiểu Âu',
      135_000,
      'Phần',
      'Hai trứng ốp la, xúc xích Đức nướng, thịt xông khói, bánh mì nướng bơ và salad trộn nhẹ.',
    ],
  ],
  'Golf Bar · Khai vị & món nhắm': [
    [
      'Gỏi xoài tôm tươi',
      165_000,
      'Phần',
      'Xoài xanh giòn, tôm sú tươi luộc vừa tới, rau thơm và nước mắm chua cay đậm đà.',
    ],
    [
      'Cánh gà chiên nước mắm tỏi',
      155_000,
      'Phần',
      'Cánh giữa chiên giòn rụm áo xốt nước mắm tỏi phi thơm lừng — món bán chạy nhất cùng bia lạnh.',
    ],
    [
      'Chả giò sen hải sản',
      145_000,
      'Phần',
      'Cuốn giòn nhân tôm mực tươi và hạt sen bùi béo, chấm xốt chua ngọt đặc trưng của Lotus.',
    ],
    [
      'Khô mực câu nướng xé sợi',
      220_000,
      'Phần',
      'Mực câu dày mình nướng than thơm ngọt tự nhiên, xé tay dùng kèm tương ớt đặc biệt.',
    ],
  ],
  'Golf Bar · Món nóng': [
    [
      'Mực ống chiên giòn xốt tartar',
      175_000,
      'Phần',
      'Mực ống tươi cắt khoanh chiên giòn vỏ mỏng, chấm xốt tartar béo nhẹ và chanh tươi.',
    ],
    [
      'Gà ta nướng sả ớt xiên que',
      165_000,
      'Phần',
      'Thịt gà ta ướp sả ớt nướng than thơm lừng, xiên gọn sạch tay.',
    ],
    [
      'Bò Úc lúc lắc khoai tây chiên',
      245_000,
      'Phần',
      'Thăn bò Úc tươi xào lửa lớn mềm mọng cùng ớt chuông, hành tây và khoai tây chiên giòn.',
    ],
    [
      'Bò Úc áp chảo xốt tiêu đen',
      265_000,
      'Phần',
      'Phục vụ trên chảo gang nóng xèo xèo cùng xốt tiêu đen đậm vị và bánh mì bơ tỏi nướng giòn.',
    ],
    [
      'Xúc xích Đức nướng & khoai tây chiên',
      195_000,
      'Phần',
      'Xúc xích Đức nướng xém cạnh dùng kèm khoai tây chiên, cải chua và mù tạt vàng.',
    ],
  ],
};

// Ảnh minh hoạ có sẵn — thay bằng ảnh thật trong Admin → Dịch vụ & giá.
export const CAFE_MENU: MenuItem[] = withImages(buildMenu('cf', MENU), {
  'Americano / Long Black (nóng / đá)': fnbImage(3),
  'Caffè Latte (nóng / đá)': fnbImage(5),
  'Cà phê đen (nóng / đá)': fnbImage(3),
  'Cà phê sữa đá': fnbImage(7),
  'Bạc sỉu (nóng / đá)': fnbImage(5),
  'Nước ép trái cây tươi (dưa hấu / thơm / ổi / cà rốt)': fnbImage(6),
  'Nước ép cam tươi': fnbImage(4),
});
