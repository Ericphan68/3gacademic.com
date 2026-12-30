import type { PhraseMap } from './types';

/**
 * Bản dịch các gói dịch vụ, khuyến mãi, thuê gậy, banner trang chủ, nhóm món và
 * đơn vị trong thực đơn. Khoá = câu tiếng Việt nguyên văn (mặc định trong code).
 * Nếu Admin sửa nội dung, câu mới chưa có bản dịch sẽ hiện tiếng Việt.
 */
export const CATALOG_PHRASES: PhraseMap = {
  // ---- Gói chơi golf
  'Gói 50 bóng tập': { en: '50-Ball Practice Bucket', ko: '연습볼 50개 패키지' },
  'Khởi động nhanh ở sân tập — phù hợp người mới hoặc tập ngắn trong giờ nghỉ.': {
    en: 'A quick warm-up at the driving range — ideal for beginners or a short session on your break.',
    ko: '드라이빙 레인지에서 가볍게 몸풀기 — 초보자나 짧은 휴식 시간 연습에 적합합니다.',
  },
  'Gói 100 bóng tập': { en: '100-Ball Practice Bucket', ko: '연습볼 100개 패키지' },
  'Đủ thời gian luyện đều các gậy, từ wedge, gậy sắt đến driver.': {
    en: 'Enough balls to work through your clubs, from wedges and irons to the driver.',
    ko: '웨지, 아이언부터 드라이버까지 고르게 연습하기에 충분합니다.',
  },
  'Thẻ 1.000 bóng': { en: '1,000-Ball Card', ko: '연습볼 1,000개 카드' },
  '1.000 bóng tập tại sân tập. Tặng 01 vòng golf 9 hố.': {
    en: '1,000 practice balls at the driving range. Includes 1 free 9-hole round.',
    ko: '드라이빙 레인지 연습볼 1,000개. 9홀 라운드 1회 무료 제공.',
  },
  'Ra sân 9 hố · Thứ 2 – Thứ 6': { en: '9-Hole Round · Mon – Fri', ko: '9홀 라운드 · 월 – 금' },
  'Một vòng 9 hố ngày thường. Từ vòng 2 trong ngày: phụ thu 200.000đ.': {
    en: 'One 9-hole round on a weekday. Each extra round the same day: +200,000đ.',
    ko: '평일 9홀 한 라운드. 같은 날 두 번째 라운드부터 200,000동 추가.',
  },
  'Ra sân 9 hố · Thứ 7 – Chủ nhật': { en: '9-Hole Round · Sat – Sun', ko: '9홀 라운드 · 토 – 일' },
  'Một vòng 9 hố cuối tuần. Từ vòng 2 trong ngày: phụ thu 200.000đ.': {
    en: 'One 9-hole round at the weekend. Each extra round the same day: +200,000đ.',
    ko: '주말 9홀 한 라운드. 같은 날 두 번째 라운드부터 200,000동 추가.',
  },
  'Golden Hour · Giờ vàng': { en: 'Golden Hour', ko: '골든 아워' },
  '09:00 – 14:00 · Thứ 2 – Thứ 6': {
    en: '09:00 – 14:00 · Mon – Fri',
    ko: '09:00 – 14:00 · 월 – 금',
  },
  '1 vòng golf 9 hố + 50 bóng tập. Đi 4 người chỉ tính tiền 3: 1.050.000đ/nhóm.': {
    en: 'One 9-hole round + 50 practice balls. Groups of 4 pay for 3: 1,050,000đ per group.',
    ko: '9홀 1라운드 + 연습볼 50개. 4명이 오면 3명 요금만: 그룹당 1,050,000동.',
  },

  // ---- Gói hội viên
  'Combo 10 buổi': { en: 'Combo · 10 Sessions', ko: '콤보 10회' },
  'Combo 15 buổi': { en: 'Combo · 15 Sessions', ko: '콤보 15회' },
  'Member 20 buổi': { en: 'Member · 20 Sessions', ko: '멤버 20회' },
  'Member 30 buổi': { en: 'Member · 30 Sessions', ko: '멤버 30회' },
  'Member VIP': { en: 'Member VIP', ko: '멤버 VIP' },
  'Gói 10 buổi.': { en: '10 sessions.', ko: '10회 이용.' },
  'Mua 15 tặng 2 (tổng 17 buổi).': {
    en: 'Buy 15, get 2 free (17 sessions in total).',
    ko: '15회 구매 시 2회 추가 (총 17회).',
  },
  'Mua 20 tặng 3 (tổng 23 buổi).': {
    en: 'Buy 20, get 3 free (23 sessions in total).',
    ko: '20회 구매 시 3회 추가 (총 23회).',
  },
  'Mua 30 tặng 5 (tổng 35 buổi).': {
    en: 'Buy 30, get 5 free (35 sessions in total).',
    ko: '30회 구매 시 5회 추가 (총 35회).',
  },
  '1 vòng golf 9 hố mỗi ngày, 50 bóng tập mỗi ngày, ưu tiên tee-time.': {
    en: 'One 9-hole round and 50 practice balls every day, plus priority tee times.',
    ko: '매일 9홀 1라운드와 연습볼 50개, 티타임 우선 예약.',
  },
  'Thời hạn 45 ngày': { en: 'Valid for 45 days', ko: '유효기간 45일' },
  'Thời hạn 60 ngày': { en: 'Valid for 60 days', ko: '유효기간 60일' },
  'Thời hạn 75 ngày': { en: 'Valid for 75 days', ko: '유효기간 75일' },
  'Thời hạn 90 ngày': { en: 'Valid for 90 days', ko: '유효기간 90일' },
  'Ra sân 9 hố · Tee ngắn (người mới)': {
    en: '9-Hole Round · Short Tee (Beginners)',
    ko: '9홀 라운드 · 숏 티 (초보자)',
  },
  'Một vòng 9 hố từ tee ngắn — nhẹ nhàng cho người mới. Thêm vòng 9 hố: 50.000đ.': {
    en: 'A 9-hole round from the short tees — easy-going for beginners. Extra 9 holes: 50,000đ.',
    ko: '숏 티에서 9홀 한 라운드 — 초보자도 부담 없이. 9홀 추가: 50,000동.',
  },

  // ---- Gói học golf
  'Học & trải nghiệm cùng HLV': {
    en: 'Learn & Play with a Coach',
    ko: '코치와 함께하는 체험 레슨',
  },
  'HLV trưởng hướng dẫn theo nhóm từ cầm gậy, swing đến chơi thử mini golf. Có suất ăn nhẹ.': {
    en: 'Our head coach guides your group from grip and swing to a round of mini golf. Light snack included.',
    ko: '헤드 코치가 그립과 스윙부터 미니 골프 체험까지 그룹으로 지도합니다. 간식 포함.',
  },
  'Học và chơi (SGI & MSC)': { en: 'Learn & Play (SGI & MSC)', ko: '레슨 & 플레이 (SGI & MSC)' },
  'Học kỹ thuật rồi ra sân thi đấu ngay. Ưu tiên giờ thấp điểm 17:00 – 22:00.': {
    en: 'Learn the technique, then head straight out to play. Best in off-peak hours, 17:00 – 22:00.',
    ko: '기술을 배운 뒤 바로 코스에서 플레이. 비피크 시간대 17:00 – 22:00 우선.',
  },
  'Khoá cơ bản cho người mới': { en: 'Beginner Fundamentals Course', ko: '초보자 기본 과정' },
  'Từ cách cầm gậy, tư thế đứng bóng đến cú swing hoàn chỉnh. Số buổi theo tiến độ của bạn.': {
    en: 'From grip and stance to a complete swing. The number of sessions follows your progress.',
    ko: '그립과 어드레스 자세부터 완성된 스윙까지. 레슨 횟수는 진도에 맞춰 조정됩니다.',
  },
  'Học nhóm 2 – 4 người': { en: 'Group Lessons (2 – 4 People)', ko: '그룹 레슨 (2 – 4명)' },
  'Học cùng bạn bè, gia đình hoặc đồng nghiệp — vui hơn và tiết kiệm hơn học riêng.': {
    en: 'Learn with friends, family or colleagues — more fun and better value than private lessons.',
    ko: '친구, 가족, 동료와 함께 — 개인 레슨보다 즐겁고 경제적입니다.',
  },
  'Golf cho trẻ em': { en: 'Junior Golf', ko: '주니어 골프' },
  'Lớp vui nhộn cho các bé, rèn sự tập trung, kiên nhẫn và vận động ngoài trời.': {
    en: 'Fun classes for kids that build focus, patience and an active outdoor life.',
    ko: '아이들을 위한 즐거운 수업 — 집중력, 인내심, 야외 활동을 길러줍니다.',
  },
  'Kèm ra sân 9 hố': { en: 'On-Course Coaching (9 Holes)', ko: '9홀 필드 레슨' },
  'Huấn luyện viên đi cùng bạn một vòng 9 hố, hướng dẫn luật chơi, cách tính điểm và chiến thuật.':
    {
      en: 'A coach plays 9 holes with you, explaining the rules, scoring and course strategy.',
      ko: '코치가 9홀을 함께 돌며 규칙, 스코어 계산법, 코스 전략을 알려드립니다.',
    },
  'Kèm riêng 1 kèm 1': { en: 'Private 1-on-1 Coaching', ko: '1:1 개인 레슨' },
  'Lộ trình riêng theo trình độ và mục tiêu của bạn. Lotus sẽ gọi tư vấn và báo giá.': {
    en: 'A personal plan for your level and goals. Lotus will call you with advice and a quote.',
    ko: '실력과 목표에 맞춘 개인 맞춤 과정. Lotus에서 전화로 상담 및 견적을 안내해 드립니다.',
  },

  // ---- Thuê gậy
  'Bộ gậy đầy đủ cho một người, nhân viên chọn theo chiều cao và tay thuận.': {
    en: 'A full set of clubs for one player, chosen by our staff to suit your height and handedness.',
    ko: '1인용 풀세트 클럽 — 키와 주로 쓰는 손에 맞춰 직원이 골라 드립니다.',
  },

  // ---- Đơn vị, thời lượng
  người: { en: 'person', ko: '인' },
  'người / vòng': { en: 'person / round', ko: '인 / 라운드' },
  vòng: { en: 'round', ko: '라운드' },
  khoá: { en: 'course', ko: '과정' },
  nhóm: { en: 'group', ko: '그룹' },
  buổi: { en: 'session', ko: '회' },
  bộ: { en: 'set', ko: '세트' },
  gói: { en: 'package', ko: '패키지' },
  thẻ: { en: 'card', ko: '카드' },
  '2 – 2,5 giờ': { en: '2 – 2.5 hours', ko: '2 – 2.5시간' },
  '4 giờ': { en: '4 hours', ko: '4시간' },
  '5 giờ': { en: '5 hours', ko: '5시간' },

  // ---- Khuyến mãi
  'Giờ vàng luyện tập — 100 bóng 150.000đ': {
    en: 'Golden Practice Hours — 100 balls for 150,000đ',
    ko: '골든 연습 타임 — 연습볼 100개 150,000đ',
  },
  'Thứ 2 đến thứ 6, trong khung 09:00 – 15:00: gói 100 bóng tập chỉ 150.000đ. Ưu đãi tập luyện mỗi ngày.':
    {
      en: 'Monday to Friday, 09:00 – 15:00: a 100-ball practice bucket for just 150,000đ. A practice deal every weekday.',
      ko: '월요일~금요일 09:00 – 15:00: 연습볼 100개 패키지가 단 150,000đ. 매일 즐기는 연습 혜택.',
    },
  'Thứ 2 – Thứ 6, 09:00 – 15:00': { en: 'Mon – Fri, 09:00 – 15:00', ko: '월 – 금, 09:00 – 15:00' },
  'Thứ 2 – Thứ 6, 09:00 – 14:00': { en: 'Mon – Fri, 09:00 – 14:00', ko: '월 – 금, 09:00 – 14:00' },
  'Golden Hour — Ưu đãi giờ vàng': {
    en: 'Golden Hour — Weekday Deal',
    ko: '골든 아워 — 평일 특가',
  },
  '1 vòng golf 9 hố + 50 bóng tập chỉ 350.000đ/người. Đi 4 người chỉ tính tiền 3: 1.050.000đ/nhóm.':
    {
      en: 'One 9-hole round + 50 practice balls for just 350,000đ per person. Groups of 4 pay for 3: 1,050,000đ per group.',
      ko: '9홀 1라운드 + 연습볼 50개가 1인 350,000동. 4명이 오면 3명 요금만: 그룹당 1,050,000동.',
    },
  'Lotus Golf Night — Golf thả ga, nướng mê say': {
    en: 'Lotus Golf Night — Golf, BBQ & good times',
    ko: 'Lotus Golf Night — 골프와 BBQ의 밤',
  },
  'Đêm tiệc nướng BBQ và mini game putting có quà tặng. Đặt trước 799.000đ/người, không đặt trước 899.000đ/người. Khách không chơi golf 449.000đ/người, trẻ em dưới 1,3 m giảm 50%.':
    {
      en: 'A BBQ night with a putting mini game and prizes. 799,000đ per person in advance, 899,000đ for walk-ins. Non-golfers 449,000đ per person; children under 1.3 m get 50% off.',
      ko: 'BBQ 파티와 경품이 걸린 퍼팅 미니 게임. 사전 예약 1인 799,000đ, 현장 899,000đ. 골프를 치지 않는 손님 1인 449,000đ, 키 1.3m 미만 어린이 50% 할인.',
    },
  'Thứ Ba 29/12/2026, 18:30 – 22:00': {
    en: 'Tuesday 29 December 2026, 18:30 – 22:00',
    ko: '2026년 12월 29일(화) 18:30 – 22:00',
  },
  'Đại tiệc cuối năm đón xuân 2027': {
    en: 'Year-end feast to welcome spring 2027',
    ko: '2027 새봄맞이 연말 만찬',
  },
  'Bốn combo từ 299.000đ tại Lotus Restaurant cho tiệc gia đình, sinh nhật, thôi nôi, tất niên. Đặt tiệc theo nhóm được tặng món, giảm hóa đơn hoặc trang trí.':
    {
      en: 'Four combos from 299,000đ at Lotus Restaurant for family meals, birthdays, first birthdays and year-end parties. Group bookings get free dishes, a bill discount or decorations.',
      ko: 'Lotus Restaurant의 콤보 4종, 299,000đ부터. 가족 모임, 생일, 돌잔치, 송년회에 좋습니다. 단체 예약 시 요리 증정, 할인 또는 장식 혜택을 드립니다.',
    },
  'Đón xuân 2027': { en: 'Welcoming spring 2027', ko: '2027 새봄맞이' },
  'Tết Dương lịch: Lotus Golf vẫn mở cửa': {
    en: 'New Year’s Day: Lotus Golf is open',
    ko: '새해 첫날에도 Lotus Golf는 영업합니다',
  },
  'Lotus Golf vẫn mở cửa đón khách ngày 01/01/2027. Hẹn gặp anh chị đầu năm!': {
    en: 'Lotus Golf is open as usual on 1 January 2027. See you in the new year!',
    ko: '2027년 1월 1일에도 Lotus Golf는 문을 엽니다. 새해에 뵙겠습니다!',
  },
  'Thứ Sáu 01/01/2027': { en: 'Friday 1 January 2027', ko: '2027년 1월 1일(금)' },
  'Ngày Thứ Tư — 1 vòng 9 hố 200.000đ': {
    en: 'Wednesday Special — 9 holes for 200,000đ',
    ko: '수요일 특가 — 9홀 라운드 200,000đ',
  },
  'Mỗi thứ Tư, ra sân một vòng 9 hố chỉ 200.000đ/người. Thỏa sức chơi golf, lan tỏa niềm vui!': {
    en: 'Every Wednesday, play a 9-hole round for just 200,000đ per person. Play all you like and share the fun!',
    ko: '매주 수요일, 9홀 라운드를 1인 200,000đ에 즐기세요. 마음껏 골프를 치고 즐거움을 나누세요!',
  },
  'Gói 100 bóng tập · 6h – 9h': {
    en: '100-Ball Practice Bucket · 6am – 9am',
    ko: '연습볼 100개 패키지 · 06시 – 09시',
  },
  'Gói 100 bóng tập · 9h – 15h': {
    en: '100-Ball Practice Bucket · 9am – 3pm',
    ko: '연습볼 100개 패키지 · 09시 – 15시',
  },
  'Gói 100 bóng tập · 15h – 20h': {
    en: '100-Ball Practice Bucket · 3pm – 8pm',
    ko: '연습볼 100개 패키지 · 15시 – 20시',
  },
  'Tập sáng sớm cho mát. Đủ thời gian luyện đều các gậy, từ wedge, gậy sắt đến driver.': {
    en: 'Practise in the cool of the early morning — enough to work through every club, from wedges and irons to the driver.',
    ko: '선선한 이른 아침 연습. 웨지, 아이언부터 드라이버까지 모든 클럽을 고르게 연습하기에 충분합니다.',
  },
  'Giá êm nhất ngày, luyện swing thả ga.': {
    en: 'The best price of the day — swing as much as you like.',
    ko: '하루 중 가장 좋은 가격, 마음껏 스윙하세요.',
  },
  'Tập buổi chiều và sau giờ làm.': {
    en: 'For afternoon and after-work practice.',
    ko: '오후와 퇴근 후 연습에 좋습니다.',
  },
  '06:00 – 09:00': {
    en: '06:00 – 09:00',
    ko: '06:00 – 09:00',
  },
  '09:00 – 15:00': {
    en: '09:00 – 15:00',
    ko: '09:00 – 15:00',
  },
  '15:00 – 20:00': {
    en: '15:00 – 20:00',
    ko: '15:00 – 20:00',
  },
  'Ra sân 9 hố · 6h – 9h': {
    en: '9-Hole Round · 6am – 9am',
    ko: '9홀 라운드 · 06시 – 09시',
  },
  'Ra sân 9 hố · 9h – 15h': {
    en: '9-Hole Round · 9am – 3pm',
    ko: '9홀 라운드 · 09시 – 15시',
  },
  'Ra sân 9 hố · 15h – 22h': {
    en: '9-Hole Round · 3pm – 10pm',
    ko: '9홀 라운드 · 15시 – 22시',
  },
  '06:00 – 09:00 · Thứ 2 – Thứ 6': {
    en: '06:00 – 09:00 · Mon – Fri',
    ko: '06:00 – 09:00 · 월 – 금',
  },
  '09:00 – 15:00 · Thứ 2 – Thứ 6': {
    en: '09:00 – 15:00 · Mon – Fri',
    ko: '09:00 – 15:00 · 월 – 금',
  },
  '15:00 – 22:00 · Thứ 2 – Thứ 6': {
    en: '15:00 – 22:00 · Mon – Fri',
    ko: '15:00 – 22:00 · 월 – 금',
  },
  'Cả ngày Thứ 7, Chủ nhật': {
    en: 'All day Saturday and Sunday',
    ko: '토·일요일 종일',
  },
  'Một vòng 9 hố buổi sáng ngày thường. Từ vòng 2 trong ngày: phụ thu 200.000đ.': {
    en: 'One weekday morning 9-hole round. Each extra round on the same day: +200,000đ.',
    ko: '평일 오전 9홀 1라운드. 같은 날 2라운드부터 200,000đ 추가.',
  },
  'Giá tốt nhất ngày cho một vòng 9 hố ngày thường. Từ vòng 2 trong ngày: phụ thu 200.000đ.': {
    en: 'The best weekday price for a 9-hole round. Each extra round on the same day: +200,000đ.',
    ko: '평일 9홀 라운드 최저가. 같은 날 2라운드부터 200,000đ 추가.',
  },
  'Một vòng 9 hố buổi chiều và buổi tối, sân lên đèn đến 22:00. Từ vòng 2 trong ngày: phụ thu 200.000đ.':
    {
      en: 'One afternoon or evening 9-hole round, floodlit until 10pm. Each extra round on the same day: +200,000đ.',
      ko: '오후·저녁 9홀 1라운드, 밤 22시까지 조명 운영. 같은 날 2라운드부터 200,000đ 추가.',
    },
  'Một vòng 9 hố cuối tuần, áp dụng mọi khung giờ. Từ vòng 2 trong ngày: phụ thu 200.000đ.': {
    en: 'One weekend 9-hole round, any time of day. Each extra round on the same day: +200,000đ.',
    ko: '주말 9홀 1라운드, 모든 시간대 동일. 같은 날 2라운드부터 200,000đ 추가.',
  },
  'Golf Night & BBQ — Golf thả ga, nướng mê say': {
    en: 'Golf Night & BBQ — Golf, BBQ & good times',
    ko: '골프 나이트 & BBQ — 골프와 바비큐를 마음껏',
  },
  'Nướng thả ga, chơi thoải mái dưới ánh đèn sân golf. Đặt trước 799.000đ/người, không đặt trước 899.000đ/người. Khách không chơi golf 449.000đ/người, trẻ em dưới 1,3 m giảm 50%. Nhớ đăng ký trước để bếp lên đồ nóng hổi!':
    {
      en: 'All-you-can-grill BBQ and golf under the floodlights. Advance booking 799,000đ per person, walk-ins 899,000đ per person. Non-golfers 449,000đ per person; kids under 1.3 m get 50% off. Please register ahead so the kitchen can have everything hot and ready!',
      ko: '조명 아래에서 즐기는 골프와 바비큐. 사전 예약 1인 799,000đ, 현장 방문 1인 899,000đ. 골프를 치지 않는 동반자 1인 449,000đ, 키 1.3 m 미만 어린이 50% 할인. 따끈한 음식 준비를 위해 미리 등록해 주세요!',
    },
  'Thứ Ba & Thứ Sáu, 18:00 – 22:00': {
    en: 'Tuesday & Friday, 18:00 – 22:00',
    ko: '매주 화·금요일, 18:00 – 22:00',
  },
  'Ưu đãi Xuân 2027 — Golf & Ẩm thực': {
    en: 'Spring 2027 Offer — Golf & Dining',
    ko: '2027 봄 프로모션 — 골프 & 다이닝',
  },
  'Chào đón Năm Mới 2027 với bảng giá sân Lotus Golf: bóng tập từ 150.000đ/100 bóng, sân 9 hố từ 300.000đ. Ưu đãi đặc biệt khi kết hợp golf và ẩm thực tại Lotus Restaurant. Golf Night & BBQ Thứ Ba & Thứ Sáu, 18:00 – 22:00 (đăng ký trước).':
    {
      en: 'Welcome 2027 with the Lotus Golf price list: practice balls from 150,000 VND per 100 balls, 9-hole rounds from 300,000 VND. Special offers when you combine golf and dining at Lotus Restaurant. Golf Night & BBQ on Tuesdays and Fridays, 18:00 – 22:00 (book ahead).',
      ko: 'Lotus Golf 요금표와 함께 2027년을 맞이하세요: 연습볼 100개 150,000동부터, 9홀 라운드 300,000동부터. Lotus Restaurant에서 골프와 식사를 함께하면 특별 혜택. 골프 나이트 & BBQ는 화요일·금요일 18:00 – 22:00 (사전 예약).',
    },
  'Xuân 2027 · Đặt sân qua điện thoại, Zalo': {
    en: 'Spring 2027 · Book by phone or Zalo',
    ko: '2027 봄 · 전화 또는 Zalo로 예약',
  },
  'Golf Night — Sân lên đèn mỗi đêm': {
    en: 'Golf Night — The course is lit every night',
    ko: '골프 나이트 — 매일 밤 야간 조명',
  },
  'Từ Thứ Hai đến Chủ nhật, sân lên đèn mỗi đêm: chơi tự do, ăn tự lo. Golfer được tặng mã giảm 10% tại Lotus Restaurant.':
    {
      en: 'Monday to Sunday, the course is floodlit every night: play as you like, dine as you like. Golfers receive a 10% discount code for Lotus Restaurant.',
      ko: '월요일부터 일요일까지 매일 밤 조명이 켜집니다. 자유롭게 플레이하고 식사도 자유롭게. 골퍼에게 Lotus Restaurant 10% 할인 코드를 드립니다.',
    },
  'Mỗi tối, Thứ 2 – Chủ nhật': {
    en: 'Every evening, Monday – Sunday',
    ko: '매일 저녁, 월 – 일',
  },
  'Thứ 4 hằng tuần, 09:00 – 15:00': {
    en: 'Every Wednesday, 09:00 – 15:00',
    ko: '매주 수요일, 09:00 – 15:00',
  },
  'Combo Golf & Ẩm thực — 1.399.000đ/4 khách': {
    en: 'Golf & Dining Combo — 1,399,000đ for 4 guests',
    ko: '골프 & 다이닝 콤보 — 4인 1,399,000đ',
  },
  '4 golfer chơi 9 hố sân Lotus và 1 bàn tiệc 4 món theo set menu: gỏi ngó sen tôm thịt, cá lóc nướng trui, chả giò sen, lẩu bắp bò nhúng mẻ.':
    {
      en: 'Four golfers play 9 holes at Lotus, then share a 4-course set menu: lotus stem salad with shrimp and pork, whole grilled snakehead fish, lotus spring rolls, and beef shank hotpot with fermented rice.',
      ko: '골퍼 4명이 Lotus에서 9홀 라운드 후 4코스 세트 메뉴를 즐깁니다: 새우·돼지고기 연근줄기 샐러드, 가물치 통구이, 연근 스프링롤, 발효쌀 소고기 샤브 전골.',
    },
  'Nhóm 4 khách · Gọi đặt trước': {
    en: 'Groups of 4 · Call to book',
    ko: '4인 그룹 · 전화 예약',
  },
  'Đặt tiệc theo nhóm — Combo 03, Combo 04 và quà tặng': {
    en: 'Group Parties — Combo 03, Combo 04 and perks',
    ko: '단체 연회 — 콤보 03, 콤보 04와 특별 혜택',
  },
  'Combo 03 699.000đ, Combo 04 799.000đ. Dưới 10 khách tặng món hoặc thức uống; trên 10 khách tặng món và giảm hóa đơn; trên 20 khách tặng trang trí backdrop; trên 30 khách tặng trang trí và giảm hóa đơn; trên 50 khách tặng trang trí và âm thanh.':
    {
      en: 'Combo 03 699,000đ, Combo 04 799,000đ. Under 10 guests: a free dish or drink; over 10: a free dish and a bill discount; over 20: a free backdrop; over 30: free decoration and a bill discount; over 50: free decoration and sound system.',
      ko: '콤보 03 699,000đ, 콤보 04 799,000đ. 10인 미만: 요리 또는 음료 서비스, 10인 이상: 요리 서비스와 할인, 20인 이상: 백드롭 장식 무료, 30인 이상: 장식 무료와 할인, 50인 이상: 장식과 음향 무료.',
    },
  'Đón xuân 2027 · Lotus Restaurant': {
    en: 'Spring 2027 · Lotus Restaurant',
    ko: '2027 봄맞이 · Lotus Restaurant',
  },
  'Giờ vàng buổi sáng': { en: 'Morning Golden Hours', ko: '아침 골든타임' },
  'Giảm 20% gói bóng tập khi đến trước 09:00.': {
    en: '20% off practice buckets when you arrive before 09:00.',
    ko: '09:00 이전 방문 시 연습볼 패키지 20% 할인.',
  },
  'Thứ 2 – Thứ 6, 06:00 – 09:00': { en: 'Mon – Fri, 06:00 – 09:00', ko: '월 – 금, 06:00 – 09:00' },
  'Đi nhóm 4 người': { en: 'Groups of Four', ko: '4인 그룹 혜택' },
  'Nhóm từ 4 người ra sân 9 hố được tặng 1 lượt thuê gậy.': {
    en: 'Groups of 4 or more playing 9 holes get one free club rental.',
    ko: '4인 이상 그룹이 9홀 라운드 시 클럽 대여 1회 무료.',
  },
  'Áp dụng mọi ngày': { en: 'Every day', ko: '매일 적용' },

  // ---- Banner trang chủ
  'Sân golf 9 hố giữa thành phố': {
    en: 'A 9-hole golf course in the city',
    ko: '도심 속 9홀 골프 코스',
  },
  'Tập bóng, ra sân, học golf — đặt lịch trong một phút, thanh toán tại quầy.': {
    en: 'Practise, play or take lessons — book in a minute, pay at the counter.',
    ko: '연습, 라운드, 레슨 — 1분 만에 예약하고 현장에서 결제하세요.',
  },
  'Đặt lịch ngay': { en: 'Book now', ko: '지금 예약' },
  'Học golf từ con số 0': { en: 'Learn golf from scratch', ko: '처음부터 배우는 골프' },
  'Huấn luyện viên hướng dẫn từ cách cầm gậy đến khi bạn tự tin ra sân.': {
    en: 'Our coaches take you from your first grip to playing the course with confidence.',
    ko: '그립 잡는 법부터 자신 있게 필드에 나갈 때까지 코치가 함께합니다.',
  },
  'Xem gói học': { en: 'See lessons', ko: '레슨 보기' },
  'Không cần mang gậy': { en: 'No clubs? No problem', ko: '클럽이 없어도 괜찮아요' },
  'Thuê bộ gậy đầy đủ ngay tại sân — chỉ cần đến và chơi.': {
    en: 'Rent a full set right here — just turn up and play.',
    ko: '현장에서 풀세트 클럽 대여 — 오셔서 바로 플레이하세요.',
  },
  'Nhà hàng ngay cạnh sân': { en: 'A restaurant right by the course', ko: '코스 바로 옆 레스토랑' },
  'Bữa trưa sau vòng golf, tiệc sinh nhật, liên hoan công ty.': {
    en: 'Lunch after your round, birthday parties and company celebrations.',
    ko: '라운드 후 점심, 생일 파티, 회사 회식까지.',
  },
  'Ưu đãi đang áp dụng': { en: 'Current offers', ko: '진행 중인 혜택' },
  'Xem các chương trình khuyến mãi mới nhất của Lotus Golf.': {
    en: 'See the latest promotions at Lotus Golf.',
    ko: 'Lotus Golf의 최신 프로모션을 확인하세요.',
  },
  'Xem bảng giá': { en: 'See prices', ko: '가격 보기' },
  'Đặt bàn': { en: 'Book a table', ko: '테이블 예약' },
  'Xem khuyến mãi': { en: 'See offers', ko: '프로모션 보기' },
  'Xem ưu đãi': { en: 'See offers', ko: '혜택 보기' },
  'Thuê gậy': { en: 'Club rental', ko: '클럽 대여' },
  'Xem thực đơn': { en: 'See the menu', ko: '메뉴 보기' },
  'Khuyến mãi': { en: 'Offers', ko: '프로모션' },
  'Ưu đãi tháng này': { en: "This month's offers", ko: '이달의 혜택' },
  'Học golf': { en: 'Golf lessons', ko: '골프 레슨' },
  'Lớp cho người mới bắt đầu': { en: 'Classes for beginners', ko: '초보자 클래스' },
  'Nhà hàng': { en: 'Restaurant', ko: '레스토랑' },
  'Đặt tiệc & sự kiện': { en: 'Parties & events', ko: '파티 & 이벤트 예약' },
  'Tin tức': { en: 'News', ko: '뉴스' },
  'Tin mới từ Lotus Golf': { en: 'Latest from Lotus Golf', ko: 'Lotus Golf 소식' },

  // ---- Nhà hàng: giới thiệu, nhóm món
  'Lánh xa phố thị ồn ào, chạm vào làn gió mát lành giữa Vườn Ẩm Thực Cánh Đồng Sen. Tại Lotus Restaurant, mỗi món ngon là sự giao hòa giữa nguyên liệu tươi sống tuyển chọn mỗi sớm mai và bàn tay chế biến tinh hoa của đội ngũ đầu bếp tâm huyết — sang trọng nhưng vẫn gần gũi, thân tình ở từng mức giá.':
    {
      en: 'Leave the busy city behind and feel the fresh breeze of our Lotus Field Culinary Garden. At Lotus Restaurant, every dish brings together fresh ingredients chosen each morning and the skilled hands of our passionate chefs — refined yet warm and welcoming at every price point.',
      ko: '도시의 소음을 벗어나 연꽃 들판 정원의 시원한 바람을 느껴보세요. Lotus Restaurant의 모든 요리는 매일 아침 엄선한 신선한 식재료와 열정 넘치는 셰프들의 솜씨가 어우러진 결과입니다 — 고급스럽지만 어느 가격대에서나 편안하고 정겹습니다.',
    },
  'Món đặc biệt': { en: 'Signature Dishes', ko: '시그니처 요리' },
  Combo: { en: 'Combo', ko: '콤보' },
  'Lotus Golf — Chào mừng 2027. Xem ưu đãi': {
    en: 'Lotus Golf — Welcome 2027. See our offers',
    ko: 'Lotus Golf — 2027년을 환영합니다. 프로모션 보기',
  },
  'Lotus Golf — Số 9 Liên Phường, Bình Trưng, TP. Hồ Chí Minh. Xem đường đi': {
    en: 'Lotus Golf — 9 Lien Phuong, Binh Trung, Ho Chi Minh City. Get directions',
    ko: 'Lotus Golf — 호치민시 빈쯩 리엔프엉 9번지. 오시는 길 보기',
  },
  'Lotus Restaurant — Hương vị Việt bên hồ sen. Số 9 Liên Phường, Bình Trưng, TP.HCM. Đặt bàn: 0918 898 481':
    {
      en: 'Lotus Restaurant — Vietnamese flavours by the lotus pond. 9 Lien Phuong, Binh Trung, Ho Chi Minh City. Reservations: 0918 898 481',
      ko: 'Lotus Restaurant — 연꽃 연못가의 베트남 맛. 호치민시 빈쯩 리엔프엉 9번지. 예약: 0918 898 481',
    },
  'Combo 01': { en: 'Combo 01', ko: '콤보 01' },
  'Combo 02': { en: 'Combo 02', ko: '콤보 02' },
  'Combo 03': { en: 'Combo 03', ko: '콤보 03' },
  'Combo 04': { en: 'Combo 04', ko: '콤보 04' },
  'Gỏi ngó sen · Chả giò sen · Mẹt cá lóc chiên xù · Bắp bò nhúng mẻ': {
    en: 'Lotus stem salad · Lotus spring rolls · Crispy fried snakehead fish platter · Beef shank hotpot in fermented rice broth',
    ko: '연꽃 줄기 샐러드 · 연꽃 스프링롤 · 바삭한 가물치 튀김 플래터 · 발효 쌀 육수 소 아롱사태 샤부샤부',
  },
  'Gỏi củ hủ dừa · Củ sen kẹp thịt chiên giòn · Lẩu gà lá giang': {
    en: 'Coconut heart salad · Crispy lotus root stuffed with pork · Chicken hotpot with sour giang leaves',
    ko: '코코넛 순 샐러드 · 고기 채운 연근 튀김 · 새콤한 장 잎 닭 전골',
  },
  'Gỏi bò bóp thấu · Cánh gà chiên mắm · Cá diêu hồng hấp Hồng Kông · Bắp bò nhúng mẻ': {
    en: 'Tangy beef salad · Fish sauce chicken wings · Hong Kong-style steamed red tilapia · Beef shank hotpot in fermented rice broth',
    ko: '새콤한 소고기 샐러드 · 느억맘 닭날개 튀김 · 홍콩식 홍틸라피아 찜 · 발효 쌀 육수 소 아롱사태 샤부샤부',
  },
  'Gỏi hải sản khoai môn · Mực rang muối Hồng Kông · Sườn heo xào chua ngọt · Lẩu cá lóc nấu chua':
    {
      en: 'Seafood and taro salad · Hong Kong-style salt-roasted squid · Sweet and sour pork ribs · Sour snakehead fish hotpot',
      ko: '해산물 토란 샐러드 · 홍콩식 소금 볶음 오징어 · 새콤달콤 돼지갈비 · 새콤한 가물치 전골',
    },
  'Thực đơn tiệc': { en: 'Party menus', ko: '연회 메뉴' },
  'Bàn 10 khách': { en: 'Table of 10', ko: '10인 테이블' },
  'Menu 01 — An Nhiên': { en: 'Menu 01 — An Nhiên (Serenity)', ko: '메뉴 01 — 안 니엔(평온)' },
  'Gỏi ngó sen tôm thịt + bánh phồng tôm · Chả giò sen chiên giòn · Gà ta nướng muối ớt + xôi chiên phồng · Cá tai tượng chiên xù cuốn bánh tráng rau sống · Lẩu riêu cua đồng bắp bò + bún tươi · Trái cây tươi theo mùa':
    {
      en: 'Lotus stem salad with shrimp and pork + prawn crackers · Crispy lotus spring rolls · Free-range chicken grilled with chilli salt + puffed fried sticky rice · Crispy elephant ear fish with rice paper and herbs · Field crab and beef shank hotpot + fresh rice noodles · Seasonal fresh fruit',
      ko: '새우·돼지고기 연꽃 줄기 샐러드 + 새우칩 · 바삭한 연꽃 스프링롤 · 토종닭 고추소금 구이 + 부풀린 찹쌀 튀김 · 코끼리귀고기 튀김과 라이스페이퍼·생채소 쌈 · 민물게·소 아롱사태 전골 + 생쌀국수 · 제철 생과일',
    },
  'Menu 02 — Sum Vầy': { en: 'Menu 02 — Sum Vầy (Togetherness)', ko: '메뉴 02 — 숨 버이(모임)' },
  'Gỏi củ hủ dừa tôm thịt + bánh phồng tôm · Mực ống hấp hành gừng · Giò heo muối chiên giòn + dưa cải chua · Bắp bò nấu tiêu xanh + bánh mì · Lẩu Thái hải sản + bún tươi · Rau câu dừa tươi':
    {
      en: 'Coconut heart salad with shrimp and pork + prawn crackers · Squid steamed with ginger and spring onion · Crispy salted pork knuckle + pickled mustard greens · Beef shank in green peppercorn sauce + bread · Thai seafood hotpot + fresh rice noodles · Fresh coconut jelly',
      ko: '새우·돼지고기 코코넛 순 샐러드 + 새우칩 · 생강·파 오징어찜 · 염장 족발 튀김 + 갓절임 · 그린페퍼 소 아롱사태 조림 + 빵 · 태국식 해산물 전골 + 생쌀국수 · 생코코넛 젤리',
    },
  'Menu 03 — Đoàn Viên': {
    en: 'Menu 03 — Đoàn Viên (Reunion)',
    ko: '메뉴 03 — 도안 비엔(가족 상봉)',
  },
  'Khai vị 2 món: Gỏi bò bóp thấu • Chả giò sen chiên giòn · Tôm sú hấp bia · Gà ta quay lu da giòn + bánh bao chiên · Cá chẽm hấp Triều Châu · Lẩu cá tầm măng chua + bún tươi · Chè long nhãn hạt sen':
    {
      en: '2 starters: Tangy beef salad • Crispy lotus spring rolls · Beer-steamed tiger prawns · Crispy jar-roasted free-range chicken + fried buns · Teochew-style steamed sea bass · Sturgeon hotpot with pickled bamboo shoots + fresh rice noodles · Longan and lotus seed sweet soup',
      ko: '전채 2종: 새콤한 소고기 샐러드 • 바삭한 연꽃 스프링롤 · 맥주 블랙타이거 새우찜 · 항아리 토종닭 구이 + 튀긴 만두빵 · 차오저우식 농어찜 · 죽순절임 철갑상어 전골 + 생쌀국수 · 용안·연자 단탕',
    },
  'Menu 04 — Phúc Lộc (Gói chủ lực)': {
    en: 'Menu 04 — Phúc Lộc (Fortune) · Signature package',
    ko: '메뉴 04 — 푹 록(복록) · 대표 패키지',
  },
  'Khai vị 2 món: Gỏi tiến vua tôm thịt • Cá thác lác chiên cốm xanh · Tôm sú hoàng kim trứng muối · Bắp bò nấu lagu + bánh mì · Cá bống mú hấp Hồng Kông · Lẩu nấm hải sản tươi + mì trứng · Chè khúc bạch hạnh nhân':
    {
      en: '2 starters: Celtuce salad with shrimp and pork • Knifefish cakes fried in green rice flakes · Tiger prawns in golden salted egg sauce · Beef shank ragout + bread · Hong Kong-style steamed grouper · Mushroom and fresh seafood hotpot + egg noodles · Almond panna cotta sweet soup',
      ko: '전채 2종: 새우·돼지고기 궁채 샐러드 • 풋쌀 입힌 칼고기 어묵 튀김 · 솔티드에그 블랙타이거 새우 · 소 아롱사태 라구 + 빵 · 홍콩식 우럭바리찜 · 버섯·생해산물 전골 + 에그누들 · 아몬드 밀크푸딩 단탕',
    },
  'Menu 05 — Thịnh Vượng': {
    en: 'Menu 05 — Thịnh Vượng (Prosperity)',
    ko: '메뉴 05 — 틴 브엉(번영)',
  },
  'Khai vị 3 món: Gỏi sứa hải sản • Mực ống xóc muối tỏi • Sụn gà chiên nước mắm · Tôm sú hấp nước dừa tươi · Gà ta hấp lá sen + xôi hạt sen · Bò Úc lúc lắc + bánh mì (hoặc khoai tây chiên) · Lẩu cá bống mú nấu ngót + bún tươi · Bánh Panna Cotta trái cây tươi':
    {
      en: '3 starters: Jellyfish and seafood salad • Squid tossed with garlic salt • Chicken cartilage in fish sauce · Tiger prawns steamed in fresh coconut water · Free-range chicken steamed in lotus leaf + lotus seed sticky rice · Australian shaking beef + bread (or French fries) · Sweet and sour grouper hotpot + fresh rice noodles · Panna cotta with fresh fruit',
      ko: '전채 3종: 해파리 해산물 샐러드 • 마늘소금 오징어 • 느억맘 닭연골 튀김 · 생코코넛 워터 블랙타이거 새우찜 · 연잎 토종닭찜 + 연자 찹쌀밥 · 호주산 소고기 큐브 볶음 + 빵(또는 감자튀김) · 우럭바리 맑은 전골 + 생쌀국수 · 생과일 판나코타',
    },
  'Menu 06 — Hỷ Lạc': { en: 'Menu 06 — Hỷ Lạc (Joy)', ko: '메뉴 06 — 히 락(기쁨)' },
  'Khai vị 3 món: Gỏi bồn bồn tôm thịt • Chả mực Hạ Long • Bò cuộn nấm kim châm nướng · Tôm càng xanh đút lò phô mai · Heo tộc quay lu chặt mẹt (hoặc Vịt tì bà da giòn + bánh bao) · Cá hồi Na Uy áp chảo xốt cam · Lẩu nấm hải sản đặc biệt + mì tươi · Chè tuyết nhĩ hạt sen táo đỏ':
    {
      en: '3 starters: Cattail shoot salad with shrimp and pork • Ha Long squid cakes • Grilled beef and enoki rolls · Baked giant river prawns with cheese · Jar-roasted heritage pork platter (or crispy pipa duck + steamed buns) · Pan-seared Norwegian salmon in orange sauce · Special mushroom and seafood hotpot + fresh noodles · Snow fungus, lotus seed and red date sweet soup',
      ko: '전채 3종: 새우·돼지고기 부들 순 샐러드 • 하롱 오징어 어묵 • 팽이버섯 소고기말이 구이 · 치즈 민물왕새우 오븐구이 · 항아리 토종돼지 구이 플래터(또는 바삭한 비파오리 + 만두빵) · 오렌지 소스 노르웨이 연어 구이 · 스페셜 버섯·해산물 전골 + 생면 · 흰목이·연자·대추 단탕',
    },
  'Menu 07 — Hoàng Kim (VIP Club House)': {
    en: 'Menu 07 — Hoàng Kim (Golden) · VIP Club House',
    ko: '메뉴 07 — 호앙 낌(황금) · VIP 클럽하우스',
  },
  'Khai vị 3 món: Gỏi hải sản Thái • Mực trứng chiên nước mắm • Tôm cuộn khoai tây · Tôm càng xanh sốt bơ tỏi + bánh mì · Heo sữa quay nguyên con + bánh bao hấp · Cá bống mú hấp xì dầu Hồng Kông (nguyên con lớn) · Lẩu cá lăng măng chua + bún tươi · Chè tổ yến hạt sen (hoặc Trái cây nhập khẩu)':
    {
      en: '3 starters: Thai seafood salad • Roe-filled squid fried in fish sauce • Potato-wrapped prawns · Giant river prawns in garlic butter + bread · Whole roast suckling pig + steamed buns · Hong Kong-style grouper steamed in soy sauce (large, whole) · Hemibagrus catfish hotpot with pickled bamboo shoots + fresh rice noodles · Bird’s nest and lotus seed sweet soup (or imported fruit)',
      ko: '전채 3종: 태국식 해산물 샐러드 • 알배기 오징어 느억맘 튀김 • 감자말이 새우 · 마늘버터 민물왕새우 + 빵 · 통 새끼돼지 구이 + 찐 만두빵 · 홍콩식 간장 우럭바리찜(큰 통마리) · 죽순절임 메기 전골 + 생쌀국수 · 제비집·연자 단탕(또는 수입 과일)',
    },
  'Khai vị & gỏi': { en: 'Starters & Salads', ko: '전채 & 샐러드' },
  'Món lai rai': { en: 'Bar Bites', ko: '안주 요리' },
  'Món đồng quê': { en: 'Countryside Dishes', ko: '베트남 시골 요리' },
  'Món gà': { en: 'Chicken', ko: '닭 요리' },
  'Món bò': { en: 'Beef', ko: '소고기 요리' },
  'Món heo': { en: 'Pork', ko: '돼지고기 요리' },
  'Hải sản': { en: 'Seafood', ko: '해산물' },
  'Đặc sản (đặt trước)': { en: 'Specialties (Pre-Order)', ko: '특선 요리 (사전 주문)' },
  'Cơm – canh – cháo – mì': { en: 'Rice, Soups, Porridge & Noodles', ko: '밥 · 국 · 죽 · 면' },
  'Ăn trưa & takeaway': { en: 'Lunch & Takeaway', ko: '점심 & 테이크아웃' },
  'Nước ép & sinh tố': { en: 'Juices & Smoothies', ko: '주스 & 스무디' },
  'Nước suối & nước ngọt': { en: 'Water & Soft Drinks', ko: '생수 & 음료' },
  Bia: { en: 'Beer', ko: '맥주' },
  'Cà phê': { en: 'Coffee', ko: '커피' },

  // ---- Đơn vị món
  '1 lạng': { en: '100 g', ko: '100g' },
  '12 cuốn': { en: '12 rolls', ko: '12줄' },
  Chai: { en: 'Bottle', ko: '병' },
  'Chai / Lon': { en: 'Bottle / Can', ko: '병 / 캔' },
  Chén: { en: 'Bowl', ko: '공기' },
  'Chén / Thố': { en: 'Bowl / Pot', ko: '공기 / 뚝배기' },
  'Keng 1L': { en: '1 L tank', ko: '1L 케그' },
  Lon: { en: 'Can', ko: '캔' },
  Ly: { en: 'Glass', ko: '잔' },
  'Mẹt 4–6 khách': { en: 'Platter for 4–6', ko: '4–6인 플래터' },
  'Nguyên con': { en: 'Whole', ko: '통마리' },
  'Nhỏ / Lớn': { en: 'Small / Large', ko: '소 / 대' },
  'Nướng / Chiên mắm': { en: 'Grilled / Fried with fish sauce', ko: '구이 / 느억맘 튀김' },
  Nồi: { en: 'Pot', ko: '냄비' },
  'Nửa / Nguyên con': { en: 'Half / Whole', ko: '반 마리 / 한 마리' },
  Phần: { en: 'Portion', ko: '인분' },
  'Theo kg': { en: 'Per kg', ko: 'kg당' },
  Thố: { en: 'Clay pot', ko: '뚝배기' },
  'Thống nhất giá': { en: 'Same price', ko: '단일 가격' },
  Trái: { en: 'Whole fruit', ko: '개' },
  'Trọn con 2 món': { en: 'Whole, cooked 2 ways', ko: '통마리 2가지 요리' },
  Tô: { en: 'Bowl', ko: '그릇' },
  'Vừa / Nguyên cái': { en: 'Medium / Whole', ko: '중 / 통째' },
  'Theo thời giá': { en: 'Market price', ko: '시가' },
};
