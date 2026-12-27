import type { MenuItem } from '@/data/catalog';
import { fnbImage } from '@/constants/media';
import { buildMenu, withImages, type MenuRow } from '@/data/menu-builder';

/**
 * Thực đơn Lotus Restaurant — Vườn Ẩm Thực Cánh Đồng Sen.
 * Nhập từ file "LOTUS RESTAURANT FINAL.pdf" (19 trang). Đây là dữ liệu MẶC ĐỊNH;
 * Admin → Dịch vụ & giá sửa được từng món.
 *
 * Giá: số → hiển thị "189.000đ"; chuỗi → hiển thị nguyên văn
 * (ví dụ "289.000đ / 575.000đ", "450.000đ / kg", "Theo thời giá").
 */

export const RESTAURANT_INTRO =
  'Lánh xa phố thị ồn ào, chạm vào làn gió mát lành giữa Vườn Ẩm Thực Cánh Đồng Sen. Tại Lotus Restaurant, mỗi món ngon là sự giao hòa giữa nguyên liệu tươi sống tuyển chọn mỗi sớm mai và bàn tay chế biến tinh hoa của đội ngũ đầu bếp tâm huyết — sang trọng nhưng vẫn gần gũi, thân tình ở từng mức giá.';

const MENU: Record<string, MenuRow[]> = {
  'Món đặc biệt': [
    [
      'Kim trư hoàng gia (heo da giòn & dồi đặc biệt)',
      389_000,
      'Phần',
      'Thịt heo quay da giòn rụm kết hợp dồi thủ công thơm lừng chuẩn vị đặc sản.',
    ],
    [
      'Mẹt heo tộc 5 món',
      790_000,
      'Mẹt 4–6 khách',
      'Ngũ vị đồng quê hội tụ trên một mẹt: hấp, nướng da giòn, nấu giả cầy đậm đà cùng dồi lòng tròn vị.',
    ],
    [
      'Mẹt gà 5 món',
      750_000,
      'Mẹt 4–6 khách',
      'Gà ta thả vườn chế biến đa dạng trên mẹt đồng quê tròn vị, thơm ngon hấp dẫn.',
    ],
    [
      'Mẹt dê',
      1_100_000,
      'Mẹt 4–6 khách',
      'Thịt dê tươi tuyển chọn chế biến đặc sắc theo phong vị đồng quê đậm đà.',
    ],
    [
      'Bò tơ nướng mắm nhĩ (kèm bánh tráng & rau sống)',
      199_000,
      'Phần',
      'Thịt bò tơ mềm ngọt nướng thơm lừng với mắm nhĩ thượng hạng, cuốn bánh tráng và rau rừng tươi mát.',
    ],
    [
      'Ba ba rang muối Hà Nội (đặt trước)',
      'Theo thời giá',
      'Theo kg',
      'Nổ muối hột hoặc nấu chuối đậu. Thịt ba ba mềm ngọt, bổ dưỡng — chế biến chuẩn vị theo yêu cầu thực khách.',
    ],
    [
      'Giò heo muối xôi xanh',
      '289.000đ / 575.000đ',
      'Vừa / Nguyên cái',
      'Giò heo muối da vàng giòn rụm, thịt mềm ngọt đậm đà dùng kèm xôi xanh thơm dẻo.',
    ],
    [
      'Gà ta rang muối lá chanh',
      '265.000đ / 550.000đ',
      'Nửa / Nguyên con',
      'Gà ta thả vườn da giòn rụm rang muối đậm đà, dậy hương lá chanh non thanh mát.',
    ],
    [
      'Gà đen hấp chẩm chéo',
      '450.000đ / kg',
      'Theo kg',
      "Gà đen (H'Mông) vùng cao thịt chắc ngọt hấp hành thơm lừng, chấm cùng chẩm chéo Tây Bắc đặc trưng.",
    ],
    [
      'Gà tiềm thuốc bắc',
      550_000,
      'Nguyên con',
      'Gà thả vườn tiềm cùng các vị thảo mộc thuốc bắc thanh bổ, nước dùng ngọt dịu dưỡng sinh.',
    ],
    [
      'Lẩu cá bống mú nấu sô đa',
      '540.000đ / kg',
      'Nguyên con',
      'Cá mú biển tươi sống thịt săn ngọt, hòa quyện nước lẩu soda thanh dịu, dùng kèm rau tươi và bún.',
    ],
    [
      'Lẩu bò tơ tiềm nấm',
      'Theo thời giá',
      'Nồi',
      'Thịt bò tơ mềm ngọt ninh cùng nấm tươi thanh tao, dùng kèm rau xanh và bún tươi.',
    ],
    [
      'Lẩu riêu cua bắp bò sườn sụn',
      369_000,
      'Nồi',
      'Gạch cua đồng béo ngậy, nước lẩu cà chua thanh dịu, dùng kèm bắp bò hoa và sườn sụn giòn ngọt.',
    ],
    [
      'Bắp bò nhúng me / nhúng mẻ (kèm bún trắng)',
      269_000,
      'Nồi',
      'Bắp bò hoa thái mỏng giòn ngọt nhúng nước dùng chua thanh dịu nhẹ, dùng kèm bún trắng và rau sống.',
    ],
    [
      'Cá tầm trọn con 2 món (nướng, lẩu)',
      '490.000đ / kg',
      'Trọn con 2 món',
      'Thịt béo thanh tao, sụn giòn sần sật — trọn vẹn hai món nướng muối ớt và lẩu măng chua.',
    ],
  ],
  'Khai vị & gỏi': [
    [
      'Súp sen (tôm cua / cua tóc tiên / tôm mực / bắp cua)',
      '55.000đ / 189.000đ',
      'Chén / Thố',
      'Sánh mịn, ngọt lành từ thịt cua tươi, hải sản giòn ngọt cùng hạt sen mềm bùi.',
    ],
    [
      'Súp sen bào ngư',
      95_000,
      'Chén',
      'Bào ngư tươi giòn ngọt hòa quyện trong nước súp sen thượng hạng.',
    ],
    [
      'Chả giò sen (12 cuốn)',
      149_000,
      '12 cuốn',
      'Vỏ vàng giòn rụm, nhân tôm thịt và hạt sen béo bùi thơm ngát.',
    ],
    [
      'Củ sen kẹp thịt chiên giòn',
      149_000,
      'Phần',
      'Lát củ sen giòn sần sật ôm trọn nhân thịt bằm đậm đà, chiên vàng rụm.',
    ],
    [
      'Bò một nắng muối kiến vàng / Khô trâu gác bếp Tây Bắc',
      149_000,
      'Phần',
      'Thịt bò một nắng dai ngọt quyện vị chua thanh độc đáo của muối kiến vàng Tây Nguyên.',
    ],
    ['Salad dầu giấm trứng', '99.000đ / 119.000đ', 'Nhỏ / Lớn'],
    ['Gỏi xoài khô cá (cá chỉ vàng · cá lìm kìm · cá lóc · cá sặc)', 149_000, 'Phần'],
    [
      'Gỏi ngó sen tôm thịt / tai heo',
      '159.000đ / 269.000đ',
      'Nhỏ / Lớn',
      'Ngó sen non trắng giòn, tôm thịt ngọt thanh quyện nước mắm chua ngọt gia truyền.',
    ],
    [
      'Gỏi ngó sen hải sản',
      179_000,
      'Phần',
      'Tôm sú, mực tươi giòn ngọt hòa quyện cùng ngó sen thanh mát.',
    ],
    ['Gỏi củ hũ dừa tôm thịt / Gỏi bồn bồn tôm thịt', 159_000, 'Phần'],
    [
      'Gỏi bò (đồng quê · tái chanh · bóp thấu · khoai môn chiên giòn)',
      '169.000đ / 289.000đ',
      'Nhỏ / Lớn',
    ],
    ['Gỏi ốc hương lá cóc', 490_000, 'Phần'],
  ],
  'Món lai rai': [
    [
      'Dưa leo ướp đá / Đậu bắp luộc / Cải xanh luộc / Rau muống luộc / Rau lang luộc',
      '59.000đ – 69.000đ',
      'Phần',
    ],
    [
      'Rau muống xào tỏi / Cải thìa xào tỏi / Cần nước xào tỏi / Bầu luộc',
      '69.000đ – 79.000đ',
      'Phần',
    ],
    ['Rau rừng Gia Lai xào tỏi / Khổ qua xào trứng (hoặc chà bông)', '85.000đ – 99.000đ', 'Phần'],
    [
      'Nấm thập cẩm xào tỏi / Cải thìa xào nấm đông cô / Rau luộc thập cẩm kèm kho quẹt',
      '99.000đ – 109.000đ',
      'Phần',
    ],
    ['Rau xào thịt bò (cải thìa · cải xanh · cần nước · khổ qua)', '129.000đ – 139.000đ', 'Phần'],
    ['Nấm thập cẩm xào bò hoặc hải sản', 169_000, 'Phần'],
    ['Khô cá chỉ vàng nướng / Khô cá lóc nướng', 129_000, 'Phần'],
    ['Khô cá lìm kìm chiên giòn kèm mắm me', 139_000, 'Phần'],
    ['Khô mực nướng / Khô mực chiên nước mắm', '179.000đ / 189.000đ', 'Nướng / Chiên mắm'],
    [
      'Khô mực cháy khoai môn',
      'Theo thời giá',
      'Phần',
      'Khô mực nướng thơm quyện khoai môn chiên giòn bùi béo, đậm đà vị lai rai.',
    ],
    [
      'Đậu hũ (chiên giòn · chiên sả · tẩm hành · lướt ván · rang muối Hồng Kông · chiên nước mắm)',
      69_000,
      'Phần',
    ],
    ['Đậu hũ hải sản nướng giấy bạc', 149_000, 'Phần'],
    ['Khoai tây chiên bơ đường / Hành tây chiên giòn / Đậu nành Nhật', 65_000, 'Phần'],
    ['Xôi bích lục chiên / Tóp mỡ Triều Khúc / Trứng chiên hành (hoặc lá mơ)', 69_000, 'Phần'],
    ['Trứng chiên thịt bằm / Nấm kim châm chiên giòn', '85.000đ / 89.000đ', 'Phần'],
    ['Nem tươi Hải Phòng / Nem ngựa Bắc Giang', 109_000, 'Phần'],
    ['Tép đồng xào khế xúc bánh đa', 139_000, 'Phần'],
    ['Chả mực Hạ Long / Cá rô bí chiên giòn', 169_000, 'Phần'],
  ],
  'Món đồng quê': [
    [
      'Cá lóc',
      219_000,
      'Nguyên con',
      'Nướng trui cuốn đọt sen · Chiên giòn / Chiên xù · Hấp bầu · Hấp lá sen.',
    ],
    [
      'Cá tai tượng (chiên xù cuốn bánh tráng mắm nêm · chưng tương)',
      389_000,
      'Nguyên con',
      'Vảy vàng giòn rụm, thịt trắng ngọt thanh, cuốn đọt sen non quyện mắm nêm đậm vị — hoặc chưng tương thơm lừng.',
    ],
    [
      'Cá diêu hồng',
      199_000,
      'Nguyên con',
      'Nướng mọi / Muối ớt / Lá sen · Chiên giòn / Chiên xù · Hấp Hồng Kông · Chưng tương.',
    ],
    ['Cá thác lác', 149_000, 'Phần', 'Chiên giòn / Chiên thì là · Hấp cải bẹ xanh.'],
    [
      'Cá lăng trọn con 2 món',
      '390.000đ / kg',
      'Trọn con 2 món',
      'Cá lăng sông dai ngọt không xương dăm: nướng muối ớt / chả cá Lã Vọng kết hợp lẩu măng chua / lẩu Thái.',
    ],
    [
      'Ếch',
      '149.000đ – 169.000đ',
      'Phần',
      'Nướng mọi / Muối ớt · Chiên giòn / Chiên bơ / Chiên mắm · Rang muối · Núp lùm · Xào lăn / Xào sả ớt · Xông lá chanh.',
    ],
    [
      'Lươn',
      189_000,
      'Phần',
      'Nướng mọi / Muối ớt · Chiên giòn · Băm xúc bánh đa · Hấp mướp · Xào sả ớt / Xào lăn · Nấu chuối đậu.',
    ],
    [
      'Vịt trời',
      '350.000đ / con',
      'Nguyên con',
      'Hấp gừng · Nướng muối ớt / Nướng chao · Hầm sả · Quay chao · Xáo măng · Nấu chao.',
    ],
    [
      'Xôi vịt trời hạt sen',
      319_000,
      'Phần',
      'Thịt vịt trời săn chắc đậm đà, dùng kèm xôi hạt sen nóng hổi.',
    ],
    [
      'Vịt xiêm',
      '210.000đ / kg',
      'Theo kg',
      'Hấp gừng · Nướng · Hầm sả · Om sấu · Nấu giả cầy · Xáo măng.',
    ],
    [
      'Xôi bồ câu hạt sen',
      269_000,
      'Phần',
      'Nếp dẻo thơm quyện thịt bồ câu mềm ngọt và hạt sen bùi béo.',
    ],
  ],
  'Món gà': [
    ['Chân gà', 89_000, 'Phần', 'Hấp hành · Chiên nước mắm · Nướng.'],
    ['Cánh gà', 99_000, 'Phần', 'Chiên nước mắm · Chiên bơ · Nướng.'],
    ['Sụn gà', 129_000, 'Phần', 'Rang muối Hồng Kông · Cháy bơ tỏi · Chiên nước mắm.'],
    [
      'Gà ta quay lu kèm xôi xanh / Gà ta 2–3 món',
      '290.000đ / 550.000đ',
      'Nửa / Nguyên con',
      'Gà ta thả vườn da vàng giòn, thịt ngọt thơm dùng kèm xôi lá dứa — hoặc chế biến 2–3 món (lòng xào + gỏi/nướng + cháo/lẩu lá giang).',
    ],
    [
      'Gà ta thả vườn',
      '265.000đ / 500.000đ',
      'Nửa / Nguyên con',
      'Hấp hành lá chanh · Hấp mắm nhỉ · Nướng mọi / Muối ớt · Ủ muối hột · Hầm sả · Tiềm ớt hiểm · Rang muối Hà Nội.',
    ],
    [
      'Gà tre thả vườn',
      389_000,
      'Nguyên con',
      'Nướng mọi / Muối ớt · Hấp mắm nhỉ · Quay chảo · Hầm sả · Tiềm ớt hiểm · Nổ muối hột.',
    ],
    [
      'Gà tre tiềm sen',
      449_000,
      'Nguyên con',
      'Gà tre thả vườn tiềm hạt sen tươi và thảo mộc, thịt mềm ngọt thơm ngát.',
    ],
    [
      'Gà tre tiềm bào ngư, đông trùng hạ thảo & táo đỏ',
      490_000,
      'Nguyên con',
      'Thượng phẩm tẩm bổ với bào ngư tươi, đông trùng hạ thảo và táo đỏ.',
    ],
    [
      'Cháo gà tre hạt sen đậu xanh',
      389_000,
      'Nồi',
      'Gà tre thả vườn nguyên con ninh cùng gạo thơm, đậu xanh và hạt sen bùi ngọt.',
    ],
    ["Gà đen (H'Mông)", '450.000đ / kg', 'Theo kg', 'Hấp hành kèm chẩm chéo · Lòng xào mướp.'],
    [
      "Gà đen (H'Mông) tiềm sen",
      849_000,
      'Nguyên con',
      'Gà đen vùng cao thịt chắc ngọt, tiềm thảo mộc đại bổ nguyên khí.',
    ],
    [
      'Lẩu gà ta tiềm sen dưỡng sinh',
      550_000,
      'Nồi',
      'Gà ta thả vườn nguyên con hòa quyện hạt sen tươi và thảo mộc quý.',
    ],
  ],
  'Món bò': [
    ['Bò một nắng muối kiến vàng / Khô trâu gác bếp Tây Bắc', 149_000, 'Phần'],
    ['Bò tơ nướng mắm nhĩ / Hấp tía tô (kèm bánh tráng & rau sống)', 199_000, 'Phần'],
    ['Bò lúc lắc kèm khoai tây chiên', 189_000, 'Phần'],
    ['Bò áp chảo cuốn cải xanh', 189_000, 'Phần'],
    ['Bắp bò nhúng me / nhúng mẻ (kèm bún trắng)', 269_000, 'Nồi'],
    [
      'Lẩu riêu cua bắp bò sườn sụn',
      369_000,
      'Nồi',
      'Gạch cua đồng béo ngậy, nước lẩu cà chua thanh dịu, dùng kèm bắp bò hoa và sườn sụn giòn ngọt.',
    ],
    ['Bò xào hành cần / Bò xào sa tế', 169_000, 'Phần'],
    ['Sườn bê tơ nướng (nướng mọi · mắm nhĩ · muối ớt)', 199_000, 'Phần'],
    ['Bắp bò hấp gừng / Bắp bò xào lá lốt', 219_000, 'Phần'],
    ['Bò Fuji sốt tiêu / Beef steak bò Fuji', 349_000, 'Phần'],
    [
      'Sườn bò tiềm sen',
      389_000,
      'Thố',
      'Sườn bò ninh nhừ mềm tan, nước tiềm trong thanh quyện vị bùi dịu của hạt sen tươi dưỡng sinh.',
    ],
    [
      'Lẩu sườn bê tươi thảo mộc',
      550_000,
      'Nồi',
      'Sườn bê non mềm ngọt ninh cùng các vị thảo mộc thanh tao, bổ dưỡng.',
    ],
  ],
  'Món heo': [
    ['Sườn non nướng mọi / Muối ớt / Rang muối Hồng Kông / Xào chua ngọt', 199_000, 'Phần'],
    [
      'Giò heo muối xôi xanh',
      '289.000đ / 575.000đ',
      'Vừa / Nguyên cái',
      'Giò heo muối chiên giòn kèm xôi.',
    ],
    ['Chẳng dừng nướng mọi / Nướng muối ớt / Chiên nước mắm', 179_000, 'Phần'],
    ['Dồi trường hấp gừng / Chiên giòn / Xào cải chua', 189_000, 'Phần'],
    [
      'Mẹt heo tộc 5 món',
      790_000,
      'Mẹt 4–6 khách',
      'Ngũ vị đồng quê hội tụ trên một mẹt: hấp, nướng da giòn, nấu giả cầy đậm đà cùng dồi lòng tròn vị.',
    ],
    ['Vú heo (nầm heo) nướng chao / Nướng muối ớt / Chiên nước mắm', 139_000, 'Phần'],
    ['Ba rọi heo cháy cạnh / Nướng muối ớt / Nướng chao riềng', 159_000, 'Phần'],
    ['Tủy heo / Óc heo (hấp tiêu xanh · chiên trứng)', 169_000, 'Phần'],
    ['Nạc nọng nướng muối ớt / Hấp nước dừa', 179_000, 'Phần'],
    ['Heo tộc cạp nách nguyên con (đặt trước 24h)', '600.000đ / kg', 'Theo kg'],
  ],
  'Hải sản': [
    [
      'Ốc hương (size tầm trung)',
      '80.000đ / 100g',
      '1 lạng',
      'Gỏi · Rang muối · Hấp sả · Hấp Thái.',
    ],
    [
      'Tôm sú tươi sống',
      '580.000đ / kg',
      'Theo kg',
      'Hấp bia / Hấp nước dừa · Nướng mọi / Muối ớt · Sốt Thái · Wasabi · Rang muối Hồng Kông / Rang me.',
    ],
    [
      'Mực tươi (mực ống · mực trứng · mực lá)',
      '550.000đ / kg',
      'Theo kg',
      'Hấp gừng · Nướng mọi / Muối ớt · Chiên giòn / Chiên bơ · Rang muối Hồng Kông · Xào sa tế / Hành cần.',
    ],
    [
      'Cua Cà Mau (cua thịt / cua gạch)',
      '799.000đ / kg',
      'Thống nhất giá',
      'Hấp · Rang me chua ngọt · Rang muối Hồng Kông.',
    ],
    [
      'Ghẹ sống',
      '759.000đ / kg',
      'Theo kg',
      'Hấp sả / Hấp bia · Rang me chua ngọt · Rang muối Hồng Kông.',
    ],
    ['Gỏi ốc hương lá cóc', 490_000, 'Phần'],
    [
      'Cá chim trắng',
      '420.000đ / kg',
      'Theo kg',
      'Nướng mọi / Muối ớt · Hấp Triều Châu / Hấp Hồng Kông · Chiên giòn xoài băm · Nấu canh ngọt.',
    ],
    [
      'Cá bống mú tươi sống',
      '540.000đ / kg',
      'Theo kg',
      'Hấp Hồng Kông · Chưng tương · Chiên giòn xoài băm · 2 món: Sashimi + Cháo / Lẩu.',
    ],
    [
      'Cá chạch lẩu',
      '660.000đ / kg',
      'Theo kg',
      'Nướng mọi / Muối ớt · Nấu canh chua me / Nhúng me · Lẩu măng chua.',
    ],
    [
      'Cá chình',
      '1.050.000đ / kg',
      'Theo kg',
      'Nướng mọi / Muối ớt · Nhúng me · Nấu chuối đậu / Nấu măng chua · Hầm sả.',
    ],
  ],
  'Đặc sản (đặt trước)': [
    [
      'Dúi (đặt trước)',
      'Theo thời giá',
      'Theo kg',
      'Hấp nguyên con · Nấu giả cầy / Nấu khoai sọ / Xào măng.',
    ],
    // Hai món dưới để ẨN mặc định: là loài thuộc diện quản lý/bảo vệ — chủ nhà hàng
    // kiểm tra giấy tờ nguồn gốc rồi bật "Hiện" trong Admin nếu muốn đăng công khai.
    [
      'Chồn hương (đặt trước)',
      'Theo thời giá',
      'Theo kg',
      'Lòng dồi · Hấp nguyên con · Nấu giả cầy / Nấu khoai sọ / Xào măng.',
      true,
    ],
    [
      'Cua đinh (đặt trước)',
      'Theo thời giá',
      'Theo kg',
      'Đặc sản quý hiếm đồng quê, thịt dày ngọt đậm — chế biến chuẩn vị theo yêu cầu thực khách.',
    ],
    [
      'Cá tra dầu — lườn bụng VIP (đặt trước)',
      'Theo thời giá',
      'Theo kg',
      'Nhúng me · Lẩu măng cay.',
      true,
    ],
    [
      'Heo tộc cạp nách nguyên con (đặt trước 24h)',
      '600.000đ / kg',
      'Theo kg',
      'Chế biến trọn con theo yêu cầu tiệc đoàn và tiếp khách VIP.',
    ],
  ],
  'Cơm – canh – cháo – mì': [
    [
      'Cơm chiên gói lá sen sốt X.O',
      189_000,
      'Phần',
      'Hạt cơm tơi ráo ấp ủ hương lá sen tươi, hòa quyện sốt X.O thượng hạng cùng tôm và hạt sen bùi ngọt.',
    ],
    [
      'Mì tươi tôm sú hấp lá sen sốt X.O',
      169_000,
      'Phần',
      'Sợi mì mềm dai thấm đẫm vị ngọt tôm sú tươi, sốt X.O và hương sen thanh tao.',
    ],
    [
      'Cháo sen đậu xanh (bắp bò · sườn non · bồ câu)',
      219_000,
      'Nồi',
      'Cháo ninh nhừ sánh mịn, ngọt thanh vị bắp bò, sườn non hoặc bồ câu tùy chọn.',
    ],
    ['Canh cà chua trứng', 79_000, 'Tô'],
    ['Canh cải xanh thịt bằm / Canh xà lách xoong thịt bằm', 119_000, 'Tô'],
    ['Canh khổ qua cá thác lác / Canh bầu nấu tôm', '149.000đ – 159.000đ', 'Tô'],
    ['Canh sườn non (cải chua · khoai sọ · măng)', 169_000, 'Tô'],
    ['Cơm chiên tỏi / Cơm chiên trứng / Mì xào chay', '79.000đ / 89.000đ / 85.000đ', 'Phần'],
    [
      'Cơm chiên cá mặn / Cơm chiên dưa bò / Cơm chiên hải sản',
      '129.000đ–139.000đ / 229.000đ–239.000đ',
      'Nhỏ / Lớn',
    ],
    [
      'Mì xào bò / Mì xào hải sản / Miến xào bò / Miến xào lươn / Miến xào cua',
      '149.000đ–169.000đ / 269.000đ–289.000đ',
      'Nhỏ / Lớn',
    ],
  ],
  'Ăn trưa & takeaway': [
    ['Cơm chiên bò lúc lắc', 99_000, 'Phần'],
    ['Cơm chiên bò xào', 89_000, 'Phần'],
    ['Cơm chiên đùi gà mắm tỏi', 69_000, 'Phần'],
    ['Cơm chiên Mã Lai', 109_000, 'Phần'],
    ['Mì xào giòn thập cẩm', 109_000, 'Phần'],
    ['Mì xào giòn hải sản', 89_000, 'Phần'],
    ['Mì gói xào bò', 79_000, 'Phần'],
    ['Mì gói xào hải sản', 99_000, 'Phần'],
    ['Miến xào thịt cua', 129_000, 'Phần'],
    ['Miến xào bò', 89_000, 'Phần'],
    ['Miến xào hải sản', 109_000, 'Phần'],
    ['Hủ tiếu xào bò giá hẹ', 79_000, 'Phần'],
    ['Hủ tiếu xào hải sản giá hẹ', 99_000, 'Phần'],
  ],
  'Nước ép & sinh tố': [
    ['Nước ép cam', 45_000, 'Ly'],
    ['Nước ép dưa hấu', 40_000, 'Ly'],
    ['Nước ép thơm', 40_000, 'Ly'],
    ['Nước ép cà rốt', 40_000, 'Ly'],
    ['Nước ép táo', 50_000, 'Ly'],
    ['Nước ép ổi', 40_000, 'Ly'],
    ['Nước ép thập cẩm 2 loại', 55_000, 'Ly'],
    ['Nước ép thập cẩm 3 loại', 60_000, 'Ly'],
    ['Nước dừa tươi', 40_000, 'Trái'],
    ['Sinh tố bơ', 55_000, 'Ly'],
    ['Sinh tố xoài', 60_000, 'Ly'],
    ['Sinh tố sapôchê', 60_000, 'Ly'],
    ['Sinh tố dừa', 55_000, 'Ly'],
    ['Sinh tố dâu', 65_000, 'Ly'],
  ],
  'Nước suối & nước ngọt': [
    ['Nước suối', 20_000, 'Chai'],
    ['Nước khoáng có ga Perrier', 65_000, 'Chai'],
    ['Coca-Cola / Coca-Cola Zero', 20_000, 'Lon'],
    ['Pepsi / 7Up', 20_000, 'Lon'],
    ['Sprite / Fanta', 20_000, 'Lon'],
    ['Soda Schweppes', 20_000, 'Lon'],
    ['Red Bull', 25_000, 'Lon'],
  ],
  Bia: [
    ['Bia Hà Nội', 22_000, 'Chai / Lon'],
    ['Bia hơi Hà Nội (keng 1L)', 75_000, 'Keng 1L'],
    ['Saigon Special', 22_000, 'Chai / Lon'],
    ['Bia 333', 22_000, 'Chai / Lon'],
    ['Tiger', 26_000, 'Chai / Lon'],
    ['Tiger Crystal', 30_000, 'Chai / Lon'],
    ['Heineken chai lùn 250ml', 28_000, 'Chai'],
    ['Heineken chai cao 330ml', 33_000, 'Chai'],
    ['Heineken Silver', 28_000, 'Chai / Lon'],
    ['Budweiser', 28_000, 'Chai / Lon'],
    ['Corona', 35_000, 'Chai'],
    ['Hoegaarden', 55_000, 'Chai'],
  ],
  'Cà phê': [
    ['Doppio Espresso (Lavazza)', 53_000, 'Ly'],
    ['Long Black (Lavazza)', 63_000, 'Ly'],
    ['Espresso Tonic (Lavazza)', 73_000, 'Ly'],
    ['Espresso Martini (Lavazza)', 83_000, 'Ly'],
    ['Americano (Lavazza)', 63_000, 'Ly'],
    ['Cappuccino (Lavazza)', 73_000, 'Ly'],
    ['Caffè Latte (Lavazza)', 83_000, 'Ly'],
    ['Espresso Việt Nam', 43_000, 'Ly'],
    ['Cà phê đen (đá / nóng)', 39_000, 'Ly'],
    ['Cà phê sữa đá', 40_000, 'Ly'],
    ['Bạc sỉu (đá / nóng)', 40_000, 'Ly'],
    ['Sữa tươi cà phê', 40_000, 'Ly'],
  ],
};

/**
 * Combo — hiện thành mục nổi bật (ảnh lớn) trên trang Nhà hàng, phía trên thực đơn.
 * Món nào trong Admin có nhóm "Combo" đều được hiện ở mục này.
 */
export const COMBO_CATEGORY = 'Combo';

const COMBOS: MenuItem[] = [
  {
    id: 'nh-combo-599',
    name: 'Combo 01 — Đại tiệc sum vầy',
    category: COMBO_CATEGORY,
    price: 599_000,
    unit: 'Combo',
    // Các món cách nhau bằng " · " → trang Nhà hàng hiện thành danh sách.
    description: 'Gỏi ngó sen · Chả giò sen · Mẹt cá lóc chiên xù · Bắp bò nhúng mẻ',
    image: '/images/restaurant/combo-599.jpg',
    visible: true,
  },
  {
    id: 'nh-combo-02',
    name: 'Combo 02',
    category: COMBO_CATEGORY,
    price: 599_000,
    unit: 'Combo',
    description:
      'Gỏi củ hủ dừa · Củ sen kẹp thịt chiên giòn · Cá diêu hồng chiên giòn · Lẩu gà lá giang',
    image: '/images/restaurant/combo-02.jpg',
    visible: true,
  },
  {
    id: 'nh-combo-03',
    name: 'Combo 03',
    category: COMBO_CATEGORY,
    price: 699_000,
    unit: 'Combo',
    description:
      'Gỏi bò bóp thấu · Cánh gà chiên mắm · Cá diêu hồng hấp Hồng Kông · Bắp bò nhúng mẻ',
    image: '/images/restaurant/combo-03.jpg',
    visible: true,
  },
  {
    id: 'nh-combo-04',
    name: 'Combo 04',
    category: COMBO_CATEGORY,
    price: 799_000,
    unit: 'Combo',
    description:
      'Gỏi hải sản khoai môn · Mực rang muối Hồng Kông · Sườn heo xào chua ngọt · Lẩu cá lóc nấu chua',
    image: '/images/restaurant/combo-04.jpg',
    visible: true,
  },
];

/**
 * Thực đơn tiệc trọn bàn — hiện trong mục Combo của trang Nhà hàng, không lặp trong thực đơn lẻ.
 * Món cách nhau bằng " · "; số khách mỗi bàn lấy từ đơn vị ("Bàn 10 khách") để tính giá/khách.
 */
export const PARTY_CATEGORY = 'Thực đơn tiệc';

const PARTY_MENUS: MenuItem[] = [
  {
    id: 'nh-tiec-01',
    name: 'Menu 01 — An Nhiên',
    category: PARTY_CATEGORY,
    price: 2500_000,
    unit: 'Bàn 10 khách',
    description:
      'Gỏi ngó sen tôm thịt + bánh phồng tôm · Chả giò sen chiên giòn · Gà ta nướng muối ớt + xôi chiên phồng · Cá tai tượng chiên xù cuốn bánh tráng rau sống · Lẩu riêu cua đồng bắp bò + bún tươi · Trái cây tươi theo mùa',
    visible: true,
  },
  {
    id: 'nh-tiec-02',
    name: 'Menu 02 — Sum Vầy',
    category: PARTY_CATEGORY,
    price: 2900_000,
    unit: 'Bàn 10 khách',
    description:
      'Gỏi củ hủ dừa tôm thịt + bánh phồng tôm · Mực ống hấp hành gừng · Giò heo muối chiên giòn + dưa cải chua · Bắp bò nấu tiêu xanh + bánh mì · Lẩu Thái hải sản + bún tươi · Rau câu dừa tươi',
    visible: true,
  },
  {
    id: 'nh-tiec-03',
    name: 'Menu 03 — Đoàn Viên',
    category: PARTY_CATEGORY,
    price: 3300_000,
    unit: 'Bàn 10 khách',
    description:
      'Khai vị 2 món: Gỏi bò bóp thấu • Chả giò sen chiên giòn · Tôm sú hấp bia · Gà ta quay lu da giòn + bánh bao chiên · Cá chẽm hấp Triều Châu · Lẩu cá tầm măng chua + bún tươi · Chè long nhãn hạt sen',
    visible: true,
  },
  {
    id: 'nh-tiec-04',
    name: 'Menu 04 — Phúc Lộc (Gói chủ lực)',
    category: PARTY_CATEGORY,
    price: 3700_000,
    unit: 'Bàn 10 khách',
    description:
      'Khai vị 2 món: Gỏi tiến vua tôm thịt • Cá thác lác chiên cốm xanh · Tôm sú hoàng kim trứng muối · Bắp bò nấu lagu + bánh mì · Cá bống mú hấp Hồng Kông · Lẩu nấm hải sản tươi + mì trứng · Chè khúc bạch hạnh nhân',
    visible: true,
  },
  {
    id: 'nh-tiec-05',
    name: 'Menu 05 — Thịnh Vượng',
    category: PARTY_CATEGORY,
    price: 4100_000,
    unit: 'Bàn 10 khách',
    description:
      'Khai vị 3 món: Gỏi sứa hải sản • Mực ống xóc muối tỏi • Sụn gà chiên nước mắm · Tôm sú hấp nước dừa tươi · Gà ta hấp lá sen + xôi hạt sen · Bò Úc lúc lắc + bánh mì (hoặc khoai tây chiên) · Lẩu cá bống mú nấu ngót + bún tươi · Bánh Panna Cotta trái cây tươi',
    visible: true,
  },
  {
    id: 'nh-tiec-06',
    name: 'Menu 06 — Hỷ Lạc',
    category: PARTY_CATEGORY,
    price: 4500_000,
    unit: 'Bàn 10 khách',
    description:
      'Khai vị 3 món: Gỏi bồn bồn tôm thịt • Chả mực Hạ Long • Bò cuộn nấm kim châm nướng · Tôm càng xanh đút lò phô mai · Heo tộc quay lu chặt mẹt (hoặc Vịt tì bà da giòn + bánh bao) · Cá hồi Na Uy áp chảo xốt cam · Lẩu nấm hải sản đặc biệt + mì tươi · Chè tuyết nhĩ hạt sen táo đỏ',
    visible: true,
  },
  {
    id: 'nh-tiec-07',
    name: 'Menu 07 — Hoàng Kim (VIP Club House)',
    category: PARTY_CATEGORY,
    price: 5000_000,
    unit: 'Bàn 10 khách',
    description:
      'Khai vị 3 món: Gỏi hải sản Thái • Mực trứng chiên nước mắm • Tôm cuộn khoai tây · Tôm càng xanh sốt bơ tỏi + bánh mì · Heo sữa quay nguyên con + bánh bao hấp · Cá bống mú hấp xì dầu Hồng Kông (nguyên con lớn) · Lẩu cá lăng măng chua + bún tươi · Chè tổ yến hạt sen (hoặc Trái cây nhập khẩu)',
    visible: true,
  },
];

// Ảnh minh hoạ có sẵn — thay bằng ảnh thật trong Admin → Dịch vụ & giá.
export const RESTAURANT_MENU: MenuItem[] = [
  ...COMBOS,
  ...withImages(buildMenu('nh', MENU), {
    'Nước ép cam': fnbImage(4),
    'Nước ép cà rốt': fnbImage(6),
    'Cà phê đen (đá / nóng)': fnbImage(3),
    'Cà phê sữa đá': fnbImage(7),
    'Bạc sỉu (đá / nóng)': fnbImage(5),
  }),
  ...PARTY_MENUS,
];
