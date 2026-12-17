import type { PhraseMap } from './types';

/** Bản dịch thực đơn Cà Phê Lotus: khoá = câu tiếng Việt nguyên văn. */
export const CAFE_PHRASES: PhraseMap = {
  // Giới thiệu & ghi chú
  'Club House & Golf Bar của Lotus Golf — cà phê Ý Lavazza, cà phê Việt, nước ép, sinh tố, điểm tâm sáng cho golfer và món nhắm Golf Bar. Phục vụ tại Club House, khu sân tập và khu vườn hồ sen.':
    {
      en: "Lotus Golf's Club House & Golf Bar — Lavazza Italian coffee, Vietnamese coffee, fresh juices, smoothies, a golfer's breakfast and Golf Bar bites. Served at the Club House, the driving range and the lotus pond garden.",
      ko: '로터스 골프 클럽하우스 & 골프 바 — 라바짜 이탈리안 커피, 베트남 커피, 생과일 주스, 스무디, 골퍼를 위한 조식과 골프 바 안주를 준비했습니다. 클럽하우스, 드라이빙 레인지, 연꽃 연못 정원에서 즐기실 수 있습니다.',
    },
  'Điểm tâm sáng phục vụ 06:00 – 10:30, tặng kèm trà sen.': {
    en: "Golfer's breakfast is served 06:00 – 10:30, with complimentary lotus tea.",
    ko: '골퍼 조식은 06:00 – 10:30에 제공되며, 연꽃차가 무료로 함께 나갑니다.',
  },
  'Món nhắm Golf Bar phục vụ 10:30 – 22:00.': {
    en: 'Golf Bar bites are served 10:30 – 22:00.',
    ko: '골프 바 안주는 10:30 – 22:00에 제공됩니다.',
  },
  'Đơn giá chưa bao gồm VAT. Vui lòng báo nhân viên nếu bạn có yêu cầu về khẩu vị hoặc dị ứng thực phẩm.':
    {
      en: 'All prices exclude VAT. Please inform our staff of any dietary preferences or food allergies.',
      ko: '모든 가격은 부가세(VAT) 별도입니다. 입맛에 관한 요청이나 식품 알레르기가 있으시면 직원에게 말씀해 주세요.',
    },

  // Danh mục
  'Cà phê Ý Lavazza': { en: 'Lavazza Italian Coffee', ko: '라바짜 이탈리안 커피' },
  'Cà phê Việt Nam': { en: 'Vietnamese Coffee', ko: '베트남 커피' },
  'Nước ép & detox': { en: 'Fresh Juices & Detox', ko: '생과일 주스 & 디톡스' },
  'Sinh tố': { en: 'Fresh Smoothies', ko: '생과일 스무디' },
  'Nước giải khát': { en: 'Soft Drinks & Mineral Water', ko: '음료 & 생수' },
  'Bia & cocktail': { en: 'Beers & Bar Cocktails', ko: '맥주 & 칵테일' },
  'Điểm tâm sáng · Món nước': { en: "Golfer's Breakfast · Noodle Soups", ko: '골퍼 조식 · 국수' },
  'Điểm tâm sáng · Bánh mì chảo & kiểu Âu': {
    en: "Golfer's Breakfast · Skillet Baguette & Western",
    ko: '골퍼 조식 · 철판 반미 & 양식',
  },
  'Golf Bar · Khai vị & món nhắm': {
    en: 'Golf Bar · Starters & Beer Bites',
    ko: '골프 바 · 애피타이저 & 맥주 안주',
  },
  'Golf Bar · Món nóng': { en: 'Golf Bar · Hot Bar Signatures', ko: '골프 바 · 따뜻한 요리' },

  // Cà phê Ý Lavazza
  'Doppio Espresso (double shot)': {
    en: 'Doppio Espresso (Double Shot)',
    ko: '도피오 에스프레소 (더블 샷)',
  },
  'Americano / Long Black (nóng / đá)': {
    en: 'Americano / Long Black (Hot / Iced)',
    ko: '아메리카노 / 롱 블랙 (핫 / 아이스)',
  },
  'Cappuccino (nóng / đá)': { en: 'Cappuccino (Hot / Iced)', ko: '카푸치노 (핫 / 아이스)' },
  'Espresso Tonic': { en: 'Espresso Tonic', ko: '에스프레소 토닉' },
  'Espresso Lavazza và Schweppes Tonic.': {
    en: 'Lavazza espresso & Schweppes Tonic.',
    ko: '라바짜 에스프레소와 Schweppes 토닉워터.',
  },
  'Caffè Latte (nóng / đá)': { en: 'Caffè Latte (Hot / Iced)', ko: '카페 라떼 (핫 / 아이스)' },

  // Cà phê Việt Nam
  'Cà phê đen (nóng / đá)': {
    en: 'Vietnamese Black Coffee (Hot / Iced)',
    ko: '베트남 블랙커피 (핫 / 아이스)',
  },
  'Cà phê sữa đá': {
    en: 'Vietnamese Iced Milk Coffee',
    ko: '베트남 연유 아이스커피 (카페 쓰어 다)',
  },
  'Bạc sỉu (nóng / đá)': {
    en: 'Bạc Sỉu – Sweet White Coffee (Hot / Iced)',
    ko: '박시우 – 달콤한 화이트 커피 (핫 / 아이스)',
  },
  'Sữa tươi cà phê': { en: 'Fresh Milk Coffee', ko: '생우유 커피' },
  'Sữa tươi với espresso.': {
    en: 'Fresh milk with espresso.',
    ko: '생우유에 에스프레소를 더했습니다.',
  },

  // Nước ép & detox
  'Nước dừa tươi lạnh': { en: 'Chilled Fresh Coconut', ko: '시원한 생코코넛 워터' },
  'Nước ép trái cây tươi (dưa hấu / thơm / ổi / cà rốt)': {
    en: 'Fresh Fruit Juice (Watermelon / Pineapple / Guava / Carrot)',
    ko: '생과일 주스 (수박 / 파인애플 / 구아바 / 당근)',
  },
  'Nước ép cam tươi': { en: 'Freshly Squeezed Orange Juice', ko: '생오렌지 주스' },
  'Nước ép táo tươi': { en: 'Fresh Apple Juice', ko: '생사과 주스' },
  'Lotus Detox Mix': { en: 'Lotus Detox Mix', ko: '로터스 디톡스 믹스' },
  'Thơm – táo – cần tây hoặc cam – cà rốt – gừng.': {
    en: 'Pineapple – apple – celery or orange – carrot – ginger.',
    ko: '파인애플 – 사과 – 셀러리 또는 오렌지 – 당근 – 생강.',
  },

  // Sinh tố
  'Sinh tố dừa': { en: 'Fresh Coconut Smoothie', ko: '코코넛 스무디' },
  'Sinh tố xoài / sapôchê': { en: 'Mango / Sapodilla Smoothie', ko: '망고 / 사포딜라 스무디' },
  'Sinh tố bơ sáp / dâu tây': { en: 'Avocado / Strawberry Smoothie', ko: '아보카도 / 딸기 스무디' },

  // Nước giải khát
  'Nước suối': { en: 'Still Mineral Water', ko: '생수' },
  'Nước ngọt & soda (Coca-Cola / Zero / Pepsi / 7Up / Sprite / Fanta / Soda Schweppes)': {
    en: 'Soft Drinks & Soda (Coca-Cola / Zero / Pepsi / 7Up / Sprite / Fanta / Schweppes Soda)',
    ko: '탄산음료 & 소다 (Coca-Cola / Zero / Pepsi / 7Up / Sprite / Fanta / Schweppes 소다)',
  },
  'Nước bù điện giải Revive': { en: 'Revive Isotonic Sports Drink', ko: 'Revive 이온 음료' },
  'Red Bull': { en: 'Red Bull (Energy Drink)', ko: 'Red Bull (에너지 드링크)' },
  'Nước khoáng có ga Perrier': { en: 'Perrier Sparkling Water', ko: 'Perrier 탄산수' },

  // Bia & cocktail
  'Heineken chai lùn 250ml / Heineken Silver / Heineken 0.0': {
    en: 'Heineken Stubby 250ml / Heineken Silver / Heineken 0.0',
    ko: 'Heineken 250ml 미니 병 / Heineken Silver / Heineken 0.0',
  },
  Budweiser: { en: 'Budweiser', ko: 'Budweiser' },
  'Heineken chai cao 330ml': { en: 'Heineken Original 330ml', ko: 'Heineken 오리지널 330ml' },
  'Corona Extra': { en: 'Corona Extra', ko: 'Corona Extra' },
  'Phục vụ kèm chanh tươi.': {
    en: 'Served with fresh lime.',
    ko: '신선한 라임과 함께 제공됩니다.',
  },
  'Hoegaarden (White / Rosée)': {
    en: 'Hoegaarden (White / Rosée)',
    ko: 'Hoegaarden (화이트 / 로제)',
  },
  'Ướp lạnh.': { en: 'Chilled.', ko: '차갑게 제공됩니다.' },
  'Espresso Martini': { en: 'Espresso Martini', ko: '에스프레소 마티니' },
  'Espresso Lavazza, vodka và Kahlúa.': {
    en: 'Lavazza espresso, vodka & Kahlúa.',
    ko: '라바짜 에스프레소, 보드카, 깔루아.',
  },

  // Điểm tâm sáng · Món nước
  'Phở bò Úc tái nạm / bắp hoa': {
    en: 'Premium Australian Beef Pho',
    ko: '호주산 소고기 쌀국수 (퍼보)',
  },
  'Nước dùng ninh xương ống bò trong thanh, thơm thảo mộc tự nhiên, thịt bò Úc tươi thái lát mỏng.':
    {
      en: 'Slow-simmered clear beef bone broth with sliced fresh Australian beef and herbs.',
      ko: '소 사골을 오래 우려낸 맑은 육수에 은은한 허브 향, 얇게 썬 신선한 호주산 소고기를 올렸습니다.',
    },
  'Hủ tiếu / mì hải sản tươi': {
    en: 'Fresh Prawn & Squid Noodle Soup',
    ko: '해산물 후띠우 / 에그누들 국수',
  },
  'Tôm sú tươi, mực ống giòn ngọt cùng nước dùng xương hầm củ cải thanh nhẹ, ít dầu mỡ.': {
    en: 'Fresh tiger prawns and squid in a light bone-and-radish broth, with your choice of noodles.',
    ko: '신선한 타이거 새우와 쫄깃한 오징어에 뼈와 무로 우린 담백한 육수, 기름기가 적습니다.',
  },
  'Miến / phở gà ta thả vườn': {
    en: 'Free-Range Chicken Noodle Soup',
    ko: '토종닭 당면 / 쌀국수 (퍼가)',
  },
  'Gà ta thả vườn thịt chắc da giòn, thơm lá chanh, nước dùng ngọt tự nhiên, nhẹ bụng trước giờ lên sân.':
    {
      en: 'Tender free-range chicken with kaffir lime leaves in a light, aromatic clear broth — easy on the stomach before your round.',
      ko: '쫄깃한 방사 토종닭과 라임잎 향, 자연스럽게 단맛이 도는 맑은 육수로 라운드 전에도 속이 편안합니다.',
    },

  // Điểm tâm sáng · Bánh mì chảo & kiểu Âu
  'Bò kho & bánh mì nướng giòn': {
    en: 'Vietnamese Beef Stew & Baguette',
    ko: '베트남식 소고기 스튜 (보코) & 바게트',
  },
  'Nạm gầu bò tươi hầm mềm thơm sả quế, dùng kèm bánh mì đặc ruột nướng nóng giòn.': {
    en: 'Slow-braised beef brisket in lemongrass-spiced broth, served with warm crispy baguette.',
    ko: '레몬그라스와 계피 향으로 부드럽게 졸인 소 양지에 바삭하게 구운 따뜻한 바게트를 곁들입니다.',
  },
  'Bánh mì chảo xíu mại trứng ốp la': {
    en: 'Sizzling Meatball & Egg Skillet',
    ko: '미트볼 & 달걀 프라이 철판 반미',
  },
  'Chảo gang nóng gồm xíu mại thịt nạc dăm giã tay, trứng ốp la lòng đào, patê gan và bánh mì nóng.':
    {
      en: 'Sizzling cast-iron skillet with handmade pork meatballs, sunny-side-up egg, liver pâté and warm baguette.',
      ko: '뜨거운 무쇠 팬에 수제 돼지고기 미트볼, 반숙 달걀 프라이, 간 파테와 따뜻한 바게트를 담았습니다.',
    },
  'Bánh mì chảo cá mòi xốt cà': {
    en: 'Sizzling Sardines in Tomato Sauce',
    ko: '정어리 토마토소스 철판 반미',
  },
  'Cá mòi xốt cà chua hành tây nóng hổi kèm trứng ốp la và bánh mì nướng kiểu Sài Gòn xưa.': {
    en: 'Classic Saigon-style sardines simmered in tomato-onion sauce with egg and crispy baguette.',
    ko: '토마토 양파 소스에 따끈하게 졸인 정어리에 달걀 프라이와 구운 바게트를 곁들인 옛 사이공 스타일입니다.',
  },
  'Điểm tâm kiểu Âu': { en: "Golfer's Western Breakfast", ko: '골퍼 웨스턴 브렉퍼스트' },
  'Hai trứng ốp la, xúc xích Đức nướng, thịt xông khói, bánh mì nướng bơ và salad trộn nhẹ.': {
    en: 'Two sunny-side-up eggs, grilled German sausage, crispy bacon, buttered toast and garden salad.',
    ko: '달걀 프라이 2개, 구운 독일식 소시지, 베이컨, 버터 토스트와 가벼운 샐러드.',
  },

  // Golf Bar · Khai vị & món nhắm
  'Gỏi xoài tôm tươi': { en: 'Green Mango Salad with Fresh Prawns', ko: '생새우 그린 망고 샐러드' },
  'Xoài xanh giòn, tôm sú tươi luộc vừa tới, rau thơm và nước mắm chua cay đậm đà.': {
    en: 'Crisp green mango tossed with fresh boiled prawns, herbs and tangy chili-lime dressing.',
    ko: '아삭한 그린 망고에 알맞게 데친 타이거 새우, 향채, 새콤매콤한 피시소스 드레싱을 버무렸습니다.',
  },
  'Cánh gà chiên nước mắm tỏi': {
    en: 'Crispy Fish-Sauce Chicken Wings',
    ko: '마늘 피시소스 닭날개 튀김',
  },
  'Cánh giữa chiên giòn rụm áo xốt nước mắm tỏi phi thơm lừng — món bán chạy nhất cùng bia lạnh.': {
    en: 'Golden crispy mid-wings glazed in savory garlic fish sauce — an all-time beer favorite.',
    ko: '바삭하게 튀긴 닭날개에 향긋한 마늘 피시소스를 입혔습니다 — 시원한 맥주와 함께 가장 인기 있는 메뉴.',
  },
  'Chả giò sen hải sản': { en: 'Lotus Seafood Spring Rolls', ko: '연씨 해산물 짜조 (스프링롤)' },
  'Cuốn giòn nhân tôm mực tươi và hạt sen bùi béo, chấm xốt chua ngọt đặc trưng của Lotus.': {
    en: "Crispy golden rolls filled with fresh shrimp, squid and lotus seeds, served with Lotus's signature sweet chili dip.",
    ko: '신선한 새우, 오징어와 고소한 연씨를 넣어 바삭하게 튀긴 롤, 로터스 특제 칠리 소스를 곁들입니다.',
  },
  'Khô mực câu nướng xé sợi': { en: 'Char-Grilled Dried Squid', ko: '숯불 마른오징어 구이' },
  'Mực câu dày mình nướng than thơm ngọt tự nhiên, xé tay dùng kèm tương ớt đặc biệt.': {
    en: 'Thick line-caught dried squid char-grilled over embers, hand-shredded and served with special chili sauce.',
    ko: '두툼한 마른오징어를 숯불에 구워 자연스러운 단맛을 살리고, 손으로 찢어 특제 칠리소스와 함께 냅니다.',
  },

  // Golf Bar · Món nóng
  'Mực ống chiên giòn xốt tartar': {
    en: 'Crispy Calamari Rings with Tartar Sauce',
    ko: '오징어 링 튀김 & 타르타르 소스',
  },
  'Mực ống tươi cắt khoanh chiên giòn vỏ mỏng, chấm xốt tartar béo nhẹ và chanh tươi.': {
    en: 'Lightly battered fresh squid rings fried golden, served with house-made tartar sauce and lemon.',
    ko: '신선한 오징어를 링으로 썰어 얇은 튀김옷으로 바삭하게 튀기고, 고소한 타르타르 소스와 레몬을 곁들입니다.',
  },
  'Gà ta nướng sả ớt xiên que': {
    en: 'Grilled Lemongrass Chili Chicken Skewers',
    ko: '레몬그라스 칠리 토종닭 꼬치구이',
  },
  'Thịt gà ta ướp sả ớt nướng than thơm lừng, xiên gọn sạch tay.': {
    en: 'Char-grilled free-range chicken skewers marinated in fragrant lemongrass and mild chili — easy to eat, no mess.',
    ko: '레몬그라스와 고추에 재운 토종닭을 숯불에 향긋하게 구운 꼬치로, 손에 묻지 않아 깔끔하게 즐길 수 있습니다.',
  },
  'Bò Úc lúc lắc khoai tây chiên': {
    en: 'Shaking Australian Beef & French Fries',
    ko: '호주산 소고기 보룩락 & 감자튀김',
  },
  'Thăn bò Úc tươi xào lửa lớn mềm mọng cùng ớt chuông, hành tây và khoai tây chiên giòn.': {
    en: 'Wok-seared tender Australian beef cubes with bell peppers, onions and crispy golden fries.',
    ko: '신선한 호주산 소 등심을 센 불에 볶아 부드럽고 촉촉하게, 파프리카, 양파, 바삭한 감자튀김과 함께 냅니다.',
  },
  'Bò Úc áp chảo xốt tiêu đen': {
    en: 'Pan-Seared Australian Beef with Black Pepper Sauce',
    ko: '호주산 소고기 팬 스테이크 & 블랙페퍼 소스',
  },
  'Phục vụ trên chảo gang nóng xèo xèo cùng xốt tiêu đen đậm vị và bánh mì bơ tỏi nướng giòn.': {
    en: 'Served sizzling on a cast-iron skillet with rich black pepper sauce and toasted garlic bread.',
    ko: '지글지글 뜨거운 무쇠 팬에 진한 블랙페퍼 소스와 바삭한 마늘 버터 빵을 곁들여 제공합니다.',
  },
  'Xúc xích Đức nướng & khoai tây chiên': {
    en: 'Grilled German Sausages & Fries',
    ko: '독일식 소시지 구이 & 감자튀김',
  },
  'Xúc xích Đức nướng xém cạnh dùng kèm khoai tây chiên, cải chua và mù tạt vàng.': {
    en: 'Grilled German sausages served with crispy fries, sauerkraut and Dijon mustard.',
    ko: '노릇하게 구운 독일식 소시지에 감자튀김, 사워크라우트, 디종 머스터드를 곁들입니다.',
  },
};
