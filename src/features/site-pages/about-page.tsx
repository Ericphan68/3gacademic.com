import { ArrowRight, Check, Maximize2, Quote } from 'lucide-react';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';

import { getIcon } from '@/components/common/icon-registry';
import { PageHero } from '@/components/common/page-hero';
import { Reveal } from '@/components/common/reveal';
import { Section, SectionHeader } from '@/components/common/section';
import { Button } from '@/components/ui/button';
import { SpecList } from '@/components/ui/misc';
import { BLUR_DATA_URL, MEDIA } from '@/constants/media';
import { BRAND_VALUES, SITE } from '@/constants/site';
import {
  ABOUT_STATS,
  BRAND_STORY,
  COURSE_STANDARDS,
  MILESTONES,
  SERVICE_PHILOSOPHY,
  TEAM_STRUCTURE,
  TECHNOLOGY_PILLARS,
  VISION_MISSION,
} from '@/data/about';
import { localePath, type SiteLang } from '@/lib/i18n/site';
import { buildMetadata } from '@/lib/seo';

type TitleBody = { title: string; description: string };

/**
 * Bản tiếng Việt đọc thẳng từ `@/data/about` và `@/constants/site` (giữ nguyên nội dung cũ);
 * bản tiếng Anh, tiếng Hàn viết riêng ở đây, cùng thứ tự phần tử. Icon lấy theo vị trí từ dữ liệu gốc.
 */
const T = {
  vi: {
    metaTitle: 'Về Lotus Golf Center',
    metaDescription:
      'Câu chuyện, tầm nhìn và triết lý dịch vụ của Lotus Golf Center — hệ sinh thái golf đô thị kết hợp sân tập, học viện, hội viên, sự kiện và không gian thư giãn.',
    keywords: ['Lotus Golf Center', 'giới thiệu sân tập golf', 'học viện golf'],
    heroEyebrow: 'Về Lotus',
    heroTitle: 'Golf thông minh. Dịch vụ từ trái tim. Kết nối bền vững.',
    heroDescription: SITE.description as string,
    storyEyebrow: 'Câu chuyện thương hiệu',
    storyTitle: 'Vì sao Lotus ra đời',
    story: BRAND_STORY.map((b) => ({ heading: b.heading, body: b.body })),
    storyImageAlt:
      'Golfer vung gậy trên sân Lotus Golf lúc hoàng hôn, phía xa là các toà nhà thành phố',
    mapEyebrow: 'Sơ đồ sân Lotus Golf',
    mapTitle: 'Sân 9 hố bao quanh mặt hồ',
    mapText:
      'Xem trước đường bóng trước khi ra sân: 9 hố của Lotus Golf nối tiếp nhau giữa các hồ nước, có lối đi đá và cây xanh bao quanh.',
    mapPoints: [
      'Các hố đánh số từ 1 đến 9 theo thứ tự chơi',
      'Mũi tên chỉ hướng đánh từ khu phát bóng đến green',
      'Hồ nước và lối đi đá bao quanh từng hố',
    ],
    mapPrices: 'Xem giá ra sân',
    mapZoom: 'Phóng to sơ đồ',
    mapAlt:
      'Sơ đồ 3D sân 9 hố Lotus Golf: các hố đánh số 1 đến 9 nằm giữa các hồ nước, mũi tên chỉ hướng đánh từ khu phát bóng đến green',
    stats: ABOUT_STATS.map((s) => ({ value: s.value, label: s.label })),
    vision: 'Tầm nhìn',
    visionText: VISION_MISSION.vision,
    mission: 'Sứ mệnh',
    missionText: VISION_MISSION.mission,
    valuesEyebrow: 'Giá trị cốt lõi',
    valuesTitle: 'Sáu điều Lotus giữ trong mọi quyết định',
    valuesDescription:
      'Không phải khẩu hiệu treo tường — đây là tiêu chí để đội ngũ tự đánh giá công việc mỗi ngày.',
    values: BRAND_VALUES.map((v) => ({
      title: v.title as string,
      description: v.description as string,
    })),
    philosophyEyebrow: 'Triết lý dịch vụ',
    philosophyTitle: 'Ba nguồn cảm hứng cho cách Lotus phục vụ',
    philosophyDescription:
      'Chúng tôi học từ những chuẩn mực đã được kiểm chứng, rồi điều chỉnh cho phù hợp với người Việt.',
    philosophy: SERVICE_PHILOSOPHY.map((p) => ({ title: p.title, description: p.description })),
    techEyebrow: 'Công nghệ',
    techTitle: 'Hệ thống lo phần lặp lại, con người lo phần quan tâm',
    techDescription:
      'Công nghệ ở Lotus không nhằm thay thế con người — nó giải phóng thời gian để đội ngũ dành cho khách hàng.',
    tech: TECHNOLOGY_PILLARS.map((p) => ({ title: p.title, description: p.description })),
    teamEyebrow: 'Đội ngũ',
    teamTitle: 'Bốn nhóm cùng vận hành một trải nghiệm',
    teamDescription: 'Mỗi nhóm có tiêu chuẩn riêng, nhưng cùng chung một cách nhìn về dịch vụ.',
    team: TEAM_STRUCTURE.map((t) => ({ name: t.name, count: t.count, description: t.description })),
    standardsEyebrow: 'Tiêu chuẩn sân',
    standardsTitle: 'Những gì được kiểm tra mỗi ngày',
    standardsDescription:
      'Chất lượng không đến từ lời hứa mà từ quy trình kiểm tra đều đặn. Đây là các hạng mục đội vận hành rà soát trước giờ mở cửa mỗi ngày.',
    standards: COURSE_STANDARDS.map((s) => ({ label: s.label, value: s.value })),
    facilityImageAlt: 'Sân tập, sân cỏ và đầm sen tại Lotus Golf',
    milestonesEyebrow: 'Hành trình phát triển',
    milestonesTitle: 'Từ ý tưởng đến hệ sinh thái',
    milestonesDescription:
      'Mỗi giai đoạn giải quyết một bài toán khác nhau, nhưng đều hướng về cùng một đích.',
    milestones: MILESTONES.map((m) => ({
      period: m.period,
      title: m.title,
      description: m.description,
    })),
    ctaTitle: 'Cách tốt nhất để hiểu Lotus là đến thử một buổi',
    ctaDescription: 'Không cần biết chơi golf, không cần mang gì theo. Chỉ cần đặt lịch và đến.',
    ctaBook: 'Đặt lịch trải nghiệm',
    ctaContact: 'Liên hệ với Lotus',
  },
  en: {
    metaTitle: 'About Lotus Golf Center',
    metaDescription:
      'The story, vision and service philosophy of Lotus Golf Center — an urban golf destination bringing together a 9-hole course, practice range, coaching, a café and a restaurant in Ho Chi Minh City.',
    keywords: ['Lotus Golf Center', 'about Lotus Golf', 'golf in Ho Chi Minh City', 'golf academy'],
    heroEyebrow: 'About Lotus',
    heroTitle: 'Smart golf. Heartfelt service. Lasting connections.',
    heroDescription:
      'A 9-hole golf course, driving range, lessons with our coaches and a restaurant right next to the course. Book online, pay at the counter.',
    storyEyebrow: 'Our story',
    storyTitle: 'Why Lotus exists',
    story: [
      {
        heading: 'It started with a simple question',
        body: 'Why does golf in Vietnam still feel out of reach? The answer isn’t really the cost — it’s the feeling. Plenty of people want to try, but hesitate to walk into a place where everyone seems to know exactly what they’re doing. Lotus Golf Center was created to close that gap.',
      },
      {
        heading: 'A whole golf destination, not just a range',
        body: 'We didn’t build a range just to sell bays by the hour. We built a place where you can learn from scratch, find the right coach, meet people who share your passion, host an important client — or simply sit down for a coffee after practice.',
      },
      {
        heading: 'Technology in the background, people at the heart',
        body: 'Our management system handles the repetitive work: bookings, check-in, remembering your preferences and tracking your lesson progress. That frees our team for the one thing machines can’t do — genuinely caring for every guest.',
      },
    ],
    storyImageAlt:
      'A golfer swinging on the Lotus Golf course at sunset, with the city skyline behind',
    mapEyebrow: 'Lotus Golf course map',
    mapTitle: 'Nine holes set around the lakes',
    mapText:
      'Plan your round before you tee off: the nine holes of Lotus Golf run between the lakes, framed by stone paths and greenery.',
    mapPoints: [
      'Holes numbered 1 to 9 in order of play',
      'Arrows show the line of play from tee to green',
      'Lakes and stone paths surround every hole',
    ],
    mapPrices: 'See round prices',
    mapZoom: 'Enlarge the map',
    mapAlt:
      'A 3D map of the Lotus Golf 9-hole course: holes numbered 1 to 9 between the lakes, with arrows showing the line of play from tee to green',
    stats: [
      { value: '06:00–22:00', label: 'Open every day' },
      { value: '48', label: 'Two-level hitting bays' },
      { value: '12', label: 'Dedicated coaches' },
      { value: '10.0', label: 'Standard green speed' },
    ],
    vision: 'Our vision',
    visionText:
      'To become Vietnam’s best-loved urban golf destination — a place where anyone can start playing golf, and everyone who has played wants to come back.',
    mission: 'Our mission',
    missionText:
      'To bring golf closer to people in Vietnam through an approachable experience, attentive service and transparent operations — so that golf becomes a natural part of city life.',
    valuesEyebrow: 'Core values',
    valuesTitle: 'Six principles behind every decision we make',
    valuesDescription:
      'Not slogans on a wall — these are the standards our team uses to measure its work every day.',
    values: [
      { title: 'Care', description: 'Service that comes from genuine attention, not a script.' },
      { title: 'Respect', description: 'Every guest is welcomed like a member.' },
      { title: 'Integrity', description: 'What we promise, we deliver — on time and to standard.' },
      {
        title: 'Transparency',
        description: 'Clear prices, benefits and policies, with no hidden fees.',
      },
      {
        title: 'Innovation',
        description: 'Technology keeps operations smooth so people can focus on service.',
      },
      { title: 'Community', description: 'Golf brings people together and keeps them connected.' },
    ],
    philosophyEyebrow: 'Service philosophy',
    philosophyTitle: 'Three inspirations behind how Lotus serves',
    philosophyDescription:
      'We learn from proven standards of hospitality, then adapt them to suit guests in Vietnam.',
    philosophy: [
      {
        title: 'Japanese attention to detail',
        description:
          'Thoughtfulness lies in the things you never have to ask for: a cold towel at just the right moment, a freshly wiped hitting mat, your usual drink ready and waiting.',
      },
      {
        title: 'Korean-style togetherness',
        description:
          'Golf isn’t only an individual sport. At Lotus we make it easy for people to meet, play together and stay in touch for the long run.',
      },
      {
        title: 'Modern management',
        description:
          'Every commitment is measurable: opening hours, response times, green quality and each student’s progress. Transparency is the foundation of trust.',
      },
    ],
    techEyebrow: 'Technology',
    techTitle: 'Systems handle the routine, people handle the care',
    techDescription:
      'Technology at Lotus isn’t meant to replace people — it frees up our team’s time so they can spend it with you.',
    tech: [
      {
        title: 'Smart booking',
        description:
          'See real-time availability and prices for every time slot, with suggestions that match your usual schedule.',
      },
      {
        title: 'QR check-in',
        description:
          'One unique QR code for each booking. Scan it at the counter and you’re in — no forms to fill in again, no waiting.',
      },
      {
        title: 'Guest profiles',
        description:
          'Your preferences, level, goals and visit history are saved, so every visit is a little easier than the last.',
      },
      {
        title: 'Lesson progress tracking',
        description:
          'Every lesson comes with coach’s notes and practice drills, shown right in the student’s account.',
      },
      {
        title: 'Wallet & rewards',
        description:
          'Your balance, vouchers and member benefits are applied automatically at checkout — no need to remind our staff.',
      },
      {
        title: 'Transparent operations',
        description:
          'Every transaction and service record is logged, so guests and staff always see the same information.',
      },
    ],
    teamEyebrow: 'Our team',
    teamTitle: 'Four teams, one seamless experience',
    teamDescription:
      'Each team has its own standards, but all share the same view of what great service means.',
    team: [
      {
        name: 'Coaching team',
        count: '12 coaches',
        description:
          '12 dedicated coaches, each focused on a specialty: beginners, juniors, putting, short game, swing and competition.',
      },
      {
        name: 'Guest services team',
        count: 'On duty 06:00–22:00',
        description:
          'Front desk, range and lounge staff are trained to one service standard and rotate between roles to understand the whole guest journey.',
      },
      {
        name: 'Operations team',
        count: 'Checks every morning',
        description:
          'Responsible for playing surfaces, equipment, safety and our technology systems, with daily inspections before opening.',
      },
      {
        name: 'Customer care team',
        count: 'Replies in < 30 minutes',
        description:
          'Handles enquiries by hotline, Zalo and email, and replies within 30 minutes during business hours.',
      },
    ],
    standardsEyebrow: 'Course standards',
    standardsTitle: 'What we check every day',
    standardsDescription:
      'Quality doesn’t come from promises but from regular inspections. These are the items our operations team reviews every morning before opening.',
    standards: [
      { label: 'Greens', value: 'Speed of 10.0, measured every morning before opening' },
      { label: 'Hitting mats', value: '48 two-level bays, checked after every guest' },
      { label: 'Range balls', value: 'Replaced on a fixed cycle, with worn balls removed weekly' },
      { label: 'Lighting', value: 'Fully lit for every evening session until 22:00' },
      {
        label: 'Safety',
        value: '25-metre safety netting and bay spacing that meets safety standards',
      },
      {
        label: 'Cleanliness',
        value: 'Restrooms and changing rooms cleaned at set times throughout the day',
      },
    ],
    facilityImageAlt: 'The range, course and lotus pond at Lotus Golf',
    milestonesEyebrow: 'Our journey',
    milestonesTitle: 'From an idea to a golf destination',
    milestonesDescription:
      'Each stage solved a different challenge, but all lead towards the same goal.',
    milestones: [
      {
        period: 'Stage 1',
        title: 'The idea takes shape',
        description:
          'Researching what city golfers really need, and choosing to build a complete golf destination rather than just a range.',
      },
      {
        period: 'Stage 2',
        title: 'Building the facilities',
        description:
          'Completing the Driving Range, Putting Green, Short Game area, Private Bays, Academy and Lounge.',
      },
      {
        period: 'Stage 3',
        title: 'Setting service standards',
        description:
          'Creating our service standards, and recruiting and training a team of dedicated coaches.',
      },
      {
        period: 'Stage 4',
        title: 'Going digital',
        description:
          'Introducing online booking, QR check-in, guest profiles and lesson progress tracking.',
      },
      {
        period: 'Stage 5',
        title: 'Growing the community',
        description:
          'Developing memberships, tournaments, networking events and programmes for businesses.',
      },
      {
        period: 'What’s next',
        title: 'More locations',
        description:
          'Bringing the Lotus model to other cities while keeping the same service standards and operating systems.',
      },
    ],
    ctaTitle: 'The best way to get to know Lotus is to come and try',
    ctaDescription: 'No golf experience needed, nothing to bring. Just book and come along.',
    ctaBook: 'Book a trial session',
    ctaContact: 'Contact Lotus',
  },
  ko: {
    metaTitle: 'Lotus Golf Center 소개',
    metaDescription:
      'Lotus Golf Center의 이야기, 비전, 서비스 철학을 소개합니다. 호치민시에서 9홀 골프 코스, 연습장, 레슨, 카페와 레스토랑을 한곳에서 즐길 수 있는 도심형 골프 공간입니다.',
    keywords: ['Lotus Golf Center', '로터스 골프 소개', '호치민 골프', '골프 아카데미'],
    heroEyebrow: 'Lotus 소개',
    heroTitle: '스마트한 골프. 진심을 담은 서비스. 오래가는 인연.',
    heroDescription:
      '9홀 골프 코스, 드라이빙 레인지, 코치와 함께하는 골프 레슨, 그리고 코스 바로 옆 레스토랑까지. 온라인으로 예약하고 현장에서 결제하세요.',
    storyEyebrow: '브랜드 스토리',
    storyTitle: 'Lotus가 시작된 이유',
    story: [
      {
        heading: '단순한 질문에서 시작했습니다',
        body: '왜 베트남에서 골프는 여전히 멀게 느껴질까요? 답은 비용이 아니라 마음에 있었습니다. 많은 분들이 골프를 해보고 싶어 하지만, 모두가 능숙해 보이는 곳에 첫발을 내딛기를 망설입니다. Lotus Golf Center는 그 거리를 좁히기 위해 탄생했습니다.',
      },
      {
        heading: '연습장을 넘어선 골프 공간',
        body: '저희는 연습장을 지어 시간 단위로 타석을 파는 데 그치지 않았습니다. 처음부터 골프를 배우고, 나에게 맞는 코치를 만나고, 같은 취미를 가진 사람들과 어울리고, 중요한 손님을 접대하거나, 연습 후 커피 한잔의 여유를 즐길 수 있는 곳을 만들었습니다.',
      },
      {
        heading: '기술은 뒤에서, 사람은 중심에',
        body: 'Lotus의 관리 시스템이 예약, 체크인, 고객 취향 기억, 레슨 진도 관리 같은 반복적인 일을 맡습니다. 덕분에 저희 직원들은 기계가 할 수 없는 일, 즉 한 분 한 분을 진심으로 챙기는 일에 집중할 수 있습니다.',
      },
    ],
    storyImageAlt: '해 질 녘 Lotus Golf 코스에서 스윙하는 골퍼와 멀리 보이는 도시 스카이라인',
    mapEyebrow: 'Lotus Golf 코스 맵',
    mapTitle: '호수를 따라 이어지는 9홀',
    mapText:
      '라운드 전에 코스를 미리 살펴보세요. Lotus Golf의 9홀은 호수 사이로 이어지며, 돌길과 나무가 둘러싸고 있습니다.',
    mapPoints: [
      '플레이 순서대로 1번부터 9번 홀까지 번호 표시',
      '화살표는 티에서 그린까지의 공략 방향',
      '모든 홀을 둘러싼 호수와 돌길',
    ],
    mapPrices: '라운드 요금 보기',
    mapZoom: '맵 크게 보기',
    mapAlt:
      'Lotus Golf 9홀 코스 3D 맵: 호수 사이에 1번부터 9번까지 번호가 매겨진 홀과 티에서 그린까지의 방향을 보여주는 화살표',
    stats: [
      { value: '06:00–22:00', label: '매일 운영' },
      { value: '48', label: '2층 타석' },
      { value: '12', label: '전담 코치' },
      { value: '10.0', label: '표준 그린 스피드' },
    ],
    vision: '비전',
    visionText:
      '베트남에서 가장 사랑받는 도심형 골프 공간이 되는 것. 누구나 골프를 시작할 수 있고, 한 번 경험한 분은 다시 찾고 싶어지는 곳을 만들고자 합니다.',
    mission: '미션',
    missionText:
      '누구나 쉽게 접근할 수 있는 경험, 정성 어린 서비스, 투명한 운영으로 골프를 베트남 사람들에게 더 가까이 전하고, 골프가 도시 생활의 자연스러운 일부가 되도록 하는 것입니다.',
    valuesEyebrow: '핵심 가치',
    valuesTitle: 'Lotus가 모든 결정에서 지키는 여섯 가지',
    valuesDescription:
      '벽에 걸린 구호가 아닙니다. 저희 팀이 매일 스스로의 일을 평가하는 기준입니다.',
    values: [
      { title: '정성', description: '매뉴얼이 아닌 진심 어린 관심으로 서비스합니다.' },
      { title: '존중', description: '모든 고객을 회원처럼 맞이합니다.' },
      { title: '신뢰', description: '약속한 것은 제시간에, 약속한 품질로 지킵니다.' },
      {
        title: '투명성',
        description: '가격, 혜택, 정책을 항상 명확하게 안내하며 숨은 비용이 없습니다.',
      },
      {
        title: '혁신',
        description: '기술로 운영을 매끄럽게 하여 사람이 서비스에 집중할 수 있게 합니다.',
      },
      {
        title: '커뮤니티',
        description: '골프는 사람들을 만나게 하고 오래도록 이어 주는 다리입니다.',
      },
    ],
    philosophyEyebrow: '서비스 철학',
    philosophyTitle: 'Lotus 서비스에 영감을 준 세 가지',
    philosophyDescription: '검증된 서비스 기준에서 배우고, 베트남 고객에게 맞게 다듬었습니다.',
    philosophy: [
      {
        title: '일본식 섬세함',
        description:
          '세심함은 요청하지 않아도 챙겨지는 디테일에 있습니다. 딱 필요한 순간의 시원한 물수건, 깨끗하게 닦인 타석 매트, 평소 즐겨 드시는 음료까지.',
      },
      {
        title: '한국식 유대감',
        description:
          '골프는 혼자 하는 운동만이 아닙니다. Lotus에서는 사람들이 만나고, 함께 라운드하고, 오래 인연을 이어갈 수 있도록 돕습니다.',
      },
      {
        title: '현대적인 운영',
        description:
          '운영 시간, 응대 시간, 그린 품질, 수강생의 레슨 진도까지 모든 약속을 수치로 관리합니다. 투명성은 신뢰의 조건입니다.',
      },
    ],
    techEyebrow: '기술',
    techTitle: '반복되는 일은 시스템이, 마음을 쓰는 일은 사람이',
    techDescription:
      'Lotus의 기술은 사람을 대신하기 위한 것이 아닙니다. 직원들이 고객에게 더 많은 시간을 쓸 수 있도록 돕습니다.',
    tech: [
      {
        title: '스마트 예약',
        description:
          '시간대별 예약 현황과 가격을 실시간으로 보여 주고, 평소 이용 패턴에 맞는 시간대를 추천해 드립니다.',
      },
      {
        title: 'QR 체크인',
        description:
          '예약마다 고유한 QR 코드가 발급됩니다. 카운터에서 스캔만 하면 바로 입장, 정보를 다시 적거나 기다릴 필요가 없습니다.',
      },
      {
        title: '고객 프로필',
        description: '취향, 실력, 목표, 이용 내역이 저장되어 방문할 때마다 더 편리해집니다.',
      },
      {
        title: '레슨 진도 관리',
        description: '매 레슨마다 코치의 코멘트와 연습 과제가 수강생 계정에 바로 표시됩니다.',
      },
      {
        title: '지갑 및 혜택',
        description:
          '잔액, 바우처, 회원 혜택이 결제 시 자동으로 적용되어 직원에게 따로 말씀하실 필요가 없습니다.',
      },
      {
        title: '투명한 운영',
        description:
          '모든 거래와 이용 내역이 기록되어 고객과 직원이 언제나 같은 정보를 확인할 수 있습니다.',
      },
    ],
    teamEyebrow: '팀 소개',
    teamTitle: '네 개의 팀이 함께 만드는 하나의 경험',
    teamDescription: '팀마다 고유한 기준이 있지만, 서비스를 바라보는 시선은 하나입니다.',
    team: [
      {
        name: '코칭 팀',
        count: '코치 12명',
        description:
          '입문자, 주니어, 퍼팅, 숏게임, 스윙, 대회 준비 등 분야별로 전담하는 12명의 코치가 있습니다.',
      },
      {
        name: '고객 서비스 팀',
        count: '06:00–22:00 상주',
        description:
          '프런트, 타석, 라운지 직원 모두 같은 서비스 기준으로 교육받으며, 순환 근무로 고객 여정 전체를 이해합니다.',
      },
      {
        name: '운영 팀',
        count: '매일 아침 점검',
        description:
          '코스 상태, 장비, 안전, 기술 시스템을 담당하며 매일 오픈 전에 정기 점검을 합니다.',
      },
      {
        name: '고객 지원 팀',
        count: '30분 이내 응답',
        description:
          '핫라인, Zalo, 이메일로 문의를 받으며 업무 시간 내 30분 이내 응답을 약속드립니다.',
      },
    ],
    standardsEyebrow: '코스 관리 기준',
    standardsTitle: '매일 점검하는 항목',
    standardsDescription:
      '품질은 약속이 아니라 꾸준한 점검에서 나옵니다. 운영 팀이 매일 오픈 전에 확인하는 항목들입니다.',
    standards: [
      { label: '그린', value: '스피드 10.0, 매일 아침 오픈 전 측정' },
      { label: '타석 매트', value: '2층 타석 48개, 고객 이용 후마다 점검' },
      { label: '연습볼', value: '정해진 주기로 교체, 마모된 볼은 매주 폐기' },
      { label: '조명', value: '22:00까지 모든 야간 시간대에 충분한 조명' },
      { label: '안전', value: '높이 25m 안전망, 안전 기준을 충족하는 타석 간격' },
      { label: '위생', value: '화장실과 탈의실은 하루 중 정해진 시간마다 청소' },
    ],
    facilityImageAlt: 'Lotus Golf 연습장, 코스와 연꽃 호수',
    milestonesEyebrow: '성장 과정',
    milestonesTitle: '아이디어에서 골프 공간으로',
    milestonesDescription: '단계마다 해결한 과제는 달랐지만, 모두 같은 목표를 향해 왔습니다.',
    milestones: [
      {
        period: '1단계',
        title: '아이디어 구상',
        description:
          '도심 골퍼들의 니즈를 조사하고, 단순한 연습장이 아닌 종합 골프 공간 모델을 정했습니다.',
      },
      {
        period: '2단계',
        title: '시설 구축',
        description:
          '드라이빙 레인지, 퍼팅 그린, 숏게임 존, 프라이빗 베이, 아카데미, 라운지를 완공했습니다.',
      },
      {
        period: '3단계',
        title: '서비스 표준화',
        description: '서비스 기준을 수립하고, 전담 코치진을 선발해 교육했습니다.',
      },
      {
        period: '4단계',
        title: '운영 디지털화',
        description: '온라인 예약, QR 체크인, 고객 프로필, 레슨 진도 관리 시스템을 도입했습니다.',
      },
      {
        period: '5단계',
        title: '커뮤니티 확장',
        description: '멤버십, 골프 대회, 네트워킹 이벤트, 기업 고객 프로그램을 키워 왔습니다.',
      },
      {
        period: '다음 목표',
        title: '지점 확대',
        description:
          '같은 서비스 기준과 운영 시스템을 유지하며 다른 도시로 모델을 넓혀 갈 계획입니다.',
      },
    ],
    ctaTitle: 'Lotus를 알아가는 가장 좋은 방법은 직접 와 보시는 것입니다',
    ctaDescription:
      '골프를 몰라도, 아무것도 챙겨 오지 않으셔도 괜찮습니다. 예약하고 오시기만 하면 됩니다.',
    ctaBook: '체험 예약하기',
    ctaContact: 'Lotus에 문의하기',
  },
} satisfies Record<
  SiteLang,
  {
    story: { heading: string; body: string }[];
    stats: { value: string; label: string }[];
    mapPoints: string[];
    values: TitleBody[];
    philosophy: TitleBody[];
    tech: TitleBody[];
    team: { name: string; count: string; description: string }[];
    standards: { label: string; value: string }[];
    milestones: { period: string; title: string; description: string }[];
    [key: string]: unknown;
  }
>;

export function aboutMetadata(lang: SiteLang): Metadata {
  const t = T[lang];
  return buildMetadata({
    lang,
    title: t.metaTitle,
    description: t.metaDescription,
    path: '/about',
    image: MEDIA.lotus.courseWide,
    keywords: t.keywords,
  });
}

export function AboutPage({ lang }: { lang: SiteLang }) {
  const t = T[lang];
  const href = (path: string) => localePath(lang, path);
  const num = (index: number) => String(index + 1).padStart(2, '0');

  return (
    <>
      <PageHero
        eyebrow={t.heroEyebrow}
        title={t.heroTitle}
        description={t.heroDescription}
        image={MEDIA.lotus.courseWide}
        breadcrumbs={[{ label: t.heroEyebrow }]}
        size="lg"
        lang={lang}
      />

      {/* Câu chuyện thương hiệu */}
      <Section>
        <div className="grid gap-12 lg:grid-cols-[1.15fr_1fr] lg:gap-20">
          <div>
            <p className="eyebrow mb-3">{t.storyEyebrow}</p>
            <h2 className="text-[1.75rem] md:text-[2.25rem] lg:text-[2.5rem]">{t.storyTitle}</h2>
            <span className="mt-6 block h-px w-16 bg-[var(--color-champagne-400)]" aria-hidden />

            <ol className="mt-8 space-y-9">
              {t.story.map((block, index) => (
                <Reveal key={block.heading} as="li" delay={index * 0.06}>
                  <div className="grid grid-cols-[3rem_1fr] gap-4">
                    <span className="text-3xl leading-none font-semibold text-[var(--color-champagne-500)]">
                      {num(index)}
                    </span>
                    <div>
                      <h3 className="text-xl">{block.heading}</h3>
                      <p className="mt-3 leading-relaxed text-[var(--color-muted)]">{block.body}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </ol>

            {/* Bốn chỉ số ngay dưới mục 03, thẳng hàng với phần chữ */}
            <dl className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-[var(--radius-lg)] border border-[var(--color-champagne-300)]/40 bg-[var(--color-champagne-300)]/20 shadow-[var(--shadow-lift)] sm:ml-16">
              {t.stats.map((stat) => (
                <div key={stat.label} className="bg-[var(--color-golf-900)] px-5 py-5">
                  <dt className="sr-only">{stat.label}</dt>
                  <dd>
                    <p className="text-2xl leading-tight font-semibold text-[var(--color-champagne-300)] md:text-3xl">
                      {stat.value}
                    </p>
                    <p className="mt-1 text-sm text-[var(--color-golf-100)]">{stat.label}</p>
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="lg:pt-10">
            <div className="relative">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[var(--radius-xl)] bg-[var(--color-muted-surface)]">
                <Image
                  src={MEDIA.lotus.golferSunset}
                  alt={t.storyImageAlt}
                  fill
                  sizes="(min-width: 1024px) 38vw, 92vw"
                  placeholder="blur"
                  blurDataURL={BLUR_DATA_URL}
                  className="object-cover object-[32%_center]"
                />
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* Sơ đồ sân 9 hố — khách thấy ngay sân trông thế nào, ngay sau câu chuyện thương hiệu */}
      <section id="so-do-san" className="section-y scroll-mt-20 bg-[var(--color-lotus-white)]">
        <div className="container-lotus grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-16">
          <div className="max-w-xl">
            <p className="eyebrow mb-3">{t.mapEyebrow}</p>
            <h2 className="text-[1.75rem] md:text-[2.25rem] lg:text-[2.5rem]">{t.mapTitle}</h2>
            <span className="mt-6 block h-px w-16 bg-[var(--color-champagne-400)]" aria-hidden />
            <p className="mt-6 leading-relaxed text-[var(--color-muted)] md:text-[17px]">
              {t.mapText}
            </p>
            <ul className="mt-6 space-y-3 text-[15px] text-[var(--color-foreground)]">
              {t.mapPoints.map((point) => (
                <li key={point} className="flex gap-3">
                  <Check
                    className="mt-0.5 size-4 shrink-0 text-[var(--color-champagne-600)]"
                    aria-hidden
                  />
                  {point}
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild variant="accent">
                <Link href={href('/choi-golf#bang-gia')}>
                  {t.mapPrices}
                  <ArrowRight aria-hidden />
                </Link>
              </Button>
              <Button asChild variant="outline">
                <a href={MEDIA.lotus.courseMap} target="_blank" rel="noopener">
                  <Maximize2 aria-hidden />
                  {t.mapZoom}
                </a>
              </Button>
            </div>
          </div>

          <a
            href={MEDIA.lotus.courseMap}
            target="_blank"
            rel="noopener"
            aria-label={t.mapZoom}
            className="group mx-auto block w-full max-w-[30rem] overflow-hidden rounded-[var(--radius-xl)] border border-[var(--color-champagne-200)] bg-[#fdf2ea] shadow-[var(--shadow-lift)]"
          >
            <Image
              src={MEDIA.lotus.courseMap}
              alt={t.mapAlt}
              width={758}
              height={1208}
              sizes="(min-width: 1024px) 30rem, 92vw"
              placeholder="blur"
              blurDataURL={BLUR_DATA_URL}
              className="block h-auto w-full transition-transform duration-700 group-hover:scale-[1.02] motion-reduce:transition-none"
            />
          </a>
        </div>
      </section>

      {/* Tầm nhìn & sứ mệnh */}
      <section className="relative isolate overflow-hidden bg-[var(--color-golf-900)] text-[var(--color-ivory)]">
        <Image
          src={MEDIA.lotus.lakeGolfers}
          alt=""
          fill
          sizes="100vw"
          className="-z-10 object-cover opacity-25"
          aria-hidden
        />
        <div
          className="absolute inset-0 -z-10 bg-gradient-to-b from-[var(--color-golf-900)]/70 via-[var(--color-golf-900)]/85 to-[var(--color-golf-900)]"
          aria-hidden
        />
        <div className="container-lotus section-y">
          <Quote className="mx-auto mb-10 size-10 text-[var(--color-champagne-300)]" aria-hidden />
          <div className="grid gap-12 md:grid-cols-2 md:gap-0 md:divide-x md:divide-[var(--color-champagne-300)]/30">
            {[
              { title: t.vision, text: t.visionText },
              { title: t.mission, text: t.missionText },
            ].map((item, index) => (
              <Reveal key={item.title} delay={index * 0.08}>
                <div className="text-center md:px-10 lg:px-16">
                  <p className="eyebrow mb-4 text-[var(--color-champagne-300)]">{item.title}</p>
                  <p className="text-xl leading-relaxed font-semibold text-[var(--color-ivory)] md:text-2xl">
                    {item.text}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Giá trị cốt lõi */}
      <Section tone="ivory">
        <SectionHeader
          eyebrow={t.valuesEyebrow}
          title={t.valuesTitle}
          description={t.valuesDescription}
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {t.values.map((value, index) => (
            <Reveal key={value.title} delay={Math.min(index * 0.05, 0.25)}>
              <div className="group h-full rounded-[var(--radius-lg)] border border-[var(--color-champagne-200)] bg-white p-7 transition-shadow duration-300 hover:shadow-[var(--shadow-lift)]">
                <div className="flex items-baseline justify-between gap-4">
                  <span className="text-4xl leading-none font-semibold text-[var(--color-champagne-500)]">
                    {num(index)}
                  </span>
                  <span
                    className="h-px flex-1 bg-[var(--color-champagne-200)] transition-colors group-hover:bg-[var(--color-champagne-400)]"
                    aria-hidden
                  />
                </div>
                <h3 className="mt-5 text-xl text-[var(--color-golf-800)]">{value.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--color-muted)]">
                  {value.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Triết lý dịch vụ */}
      <Section>
        <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:items-center lg:gap-20">
          <div className="relative aspect-[4/3] overflow-hidden rounded-[var(--radius-xl)] bg-[var(--color-muted-surface)] lg:aspect-[4/5]">
            <Image
              src={MEDIA.lotus.hutBridge}
              alt={t.facilityImageAlt}
              fill
              sizes="(min-width: 1024px) 40vw, 92vw"
              placeholder="blur"
              blurDataURL={BLUR_DATA_URL}
              className="object-cover"
            />
          </div>

          <div>
            <SectionHeader
              eyebrow={t.philosophyEyebrow}
              title={t.philosophyTitle}
              description={t.philosophyDescription}
            />
            <ol className="divide-y divide-[var(--color-border)] border-y border-[var(--color-border)]">
              {t.philosophy.map((item, index) => (
                <Reveal key={item.title} as="li" delay={index * 0.07}>
                  <div className="grid grid-cols-[2.75rem_1fr] gap-4 py-6">
                    <span className="flex size-10 items-center justify-center rounded-full bg-[var(--color-golf-900)] text-base font-semibold text-[var(--color-champagne-300)]">
                      {index + 1}
                    </span>
                    <div>
                      <h3 className="text-lg">{item.title}</h3>
                      <p className="mt-2 leading-relaxed text-[var(--color-muted)]">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </ol>
          </div>
        </div>
      </Section>

      {/* Đội ngũ */}
      <Section tone="ivory">
        <SectionHeader
          eyebrow={t.teamEyebrow}
          title={t.teamTitle}
          description={t.teamDescription}
        />

        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {t.team.map((team, index) => {
            const Icon = getIcon(TEAM_STRUCTURE[index]?.icon ?? '');
            return (
              <Reveal key={team.name} delay={index * 0.06}>
                <div className="h-full overflow-hidden rounded-[var(--radius-lg)] border border-[var(--color-champagne-200)] bg-white">
                  <div className="flex items-center gap-3 bg-[var(--color-golf-900)] px-6 py-5">
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-full border border-[var(--color-champagne-300)]/50 text-[var(--color-champagne-300)]">
                      <Icon className="size-5" aria-hidden />
                    </span>
                    <div>
                      <h3 className="text-base text-[var(--color-ivory)]">{team.name}</h3>
                      <p className="text-xs font-medium text-[var(--color-champagne-300)]">
                        {team.count}
                      </p>
                    </div>
                  </div>
                  <p className="p-6 text-sm leading-relaxed text-[var(--color-muted)]">
                    {team.description}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </Section>

      {/* Tiêu chuẩn sân */}
      <Section>
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-20">
          <div>
            <p className="eyebrow mb-3">{t.standardsEyebrow}</p>
            <h2 className="text-3xl md:text-4xl lg:text-[2.75rem]">{t.standardsTitle}</h2>
            <p className="mt-4 leading-relaxed text-[var(--color-muted)]">
              {t.standardsDescription}
            </p>
            <div className="mt-8 rounded-[var(--radius-lg)] border border-[var(--color-champagne-200)] bg-white px-6 py-2">
              <SpecList items={t.standards} />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {[
              MEDIA.facility['driving-range'],
              MEDIA.facility['putting-green'],
              MEDIA.lotus.lotusFlower,
              MEDIA.lotus.lakeGolfers,
            ].map((src, index) => (
              <div
                key={src}
                className={`relative aspect-[4/5] overflow-hidden rounded-[var(--radius-lg)] bg-[var(--color-muted-surface)] ${index % 2 ? 'translate-y-8' : ''}`}
              >
                <Image
                  src={src}
                  alt={t.facilityImageAlt}
                  fill
                  sizes="(min-width: 1024px) 22vw, 45vw"
                  placeholder="blur"
                  blurDataURL={BLUR_DATA_URL}
                  className="object-cover"
                />
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* CTA */}
      <section className="relative isolate overflow-hidden bg-[var(--color-golf-900)]">
        <Image
          src={MEDIA.lotus.range}
          alt=""
          fill
          sizes="100vw"
          className="-z-10 object-cover opacity-35"
          aria-hidden
        />
        <div
          className="absolute inset-0 -z-10 bg-gradient-to-r from-[var(--color-golf-900)] via-[var(--color-golf-900)]/85 to-[var(--color-golf-900)]/60"
          aria-hidden
        />
        <div className="container-lotus py-16 md:py-24">
          <div className="mx-auto max-w-2xl text-center">
            <span
              className="mx-auto mb-6 block h-px w-16 bg-[var(--color-champagne-400)]"
              aria-hidden
            />
            <h2 className="text-3xl text-[var(--color-ivory)] md:text-4xl lg:text-5xl">
              {t.ctaTitle}
            </h2>
            <p className="mt-4 text-[var(--color-golf-100)]">{t.ctaDescription}</p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Button asChild variant="gold" size="lg">
                <Link href={href('/dat-lich')}>
                  {t.ctaBook}
                  <ArrowRight aria-hidden />
                </Link>
              </Button>
              <Button asChild variant="inverse-outline" size="lg">
                <Link href={href('/contact')}>{t.ctaContact}</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
