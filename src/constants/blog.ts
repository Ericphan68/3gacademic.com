/**
 * Mục "Khám phá & tin tức" (/thu-vien): chuyên mục bài viết.
 *
 * Mỗi bài trong Admin → Tin tức có một "Danh mục" — đúng bằng một `label` dưới đây.
 * Bài thuộc chủ đề kiến thức hiện ở phần "Kiến thức golf"; bài "Tin tức" / "Sự kiện"
 * hiện ở phần "Tin tức & sự kiện". "Golf trong nước & quốc tế" là tin tổng hợp giải bên ngoài.
 */

export interface BlogTopic {
  /** Dùng trên đường dẫn: /thu-vien?chu-de=ky-thuat */
  slug: string;
  /** Lưu vào cột `category` của bài viết. */
  label: string;
  description: string;
}

export const KNOWLEDGE_TOPICS: BlogTopic[] = [
  {
    slug: 'nhap-mon',
    label: 'Nhập môn golf',
    description: 'Bắt đầu từ con số 0: sân tập, sân 9 hố, buổi đầu tiên.',
  },
  {
    slug: 'ky-thuat',
    label: 'Kỹ thuật & luyện tập',
    description: 'Cầm gậy, tư thế, cú swing, putting và cách tập hiệu quả.',
  },
  {
    slug: 'luat-golf',
    label: 'Luật & thuật ngữ',
    description: 'Luật cơ bản, cách tính điểm và những từ hay gặp trên sân.',
  },
  {
    slug: 'dung-cu',
    label: 'Dụng cụ & trang phục',
    description: 'Chọn gậy, bóng, giày và trang phục phù hợp.',
  },
  {
    slug: 'van-hoa',
    label: 'Văn hoá sân golf',
    description: 'Phép lịch sự, nhịp chơi và cách giữ gìn mặt sân.',
  },
];

export const NEWS_TOPICS: BlogTopic[] = [
  { slug: 'tin-tuc', label: 'Tin tức', description: 'Thông báo và tin mới từ Lotus Golf.' },
  { slug: 'su-kien', label: 'Sự kiện', description: 'Giải đấu, ngày hội và hoạt động sắp tới.' },
  {
    slug: 'golf-trong-nuoc-quoc-te',
    label: 'Golf trong nước & quốc tế',
    description: 'Tin giải đấu golf Việt Nam và thế giới — không phải sự kiện do Lotus tổ chức.',
  },
];

export const ALL_TOPICS = [...KNOWLEDGE_TOPICS, ...NEWS_TOPICS];

const norm = (s: string | null | undefined) => (s ?? '').trim().toLowerCase();

/** Chủ đề của một bài theo danh mục đã lưu (không phân biệt hoa thường). */
export function topicOf(category: string | null | undefined): BlogTopic | undefined {
  return ALL_TOPICS.find((t) => norm(t.label) === norm(category));
}

/** Bài kiến thức = danh mục thuộc KNOWLEDGE_TOPICS (hoặc chữ "Kiến thức" cũ). */
export function isKnowledge(category: string | null | undefined): boolean {
  const c = norm(category);
  return c === 'kiến thức' || KNOWLEDGE_TOPICS.some((t) => norm(t.label) === c);
}
