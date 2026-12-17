import Link from 'next/link';

import { PortalHeader } from '@/components/dashboard/portal-shell';
import { Button } from '@/components/ui/button';
import { BannerEditor } from '@/features/admin/banner-editor';
import { getHomeBanners } from '@/server/services/homeBannerService';
import { listPublishedPosts } from '@/server/services/postService';

export const dynamic = 'force-dynamic';

const PAGE_LINKS = [
  { label: 'Đặt lịch', href: '/dat-lich' },
  { label: 'Chơi golf', href: '/choi-golf' },
  { label: 'Học golf', href: '/hoc-golf' },
  { label: 'Cà phê', href: '/ca-phe' },
  { label: 'Nhà hàng', href: '/nha-hang' },
  { label: 'Nhà hàng — Đặt bàn', href: '/nha-hang#dat-ban' },
  { label: 'Khuyến mãi', href: '/khuyen-mai' },
  { label: 'Tin tức', href: '/thu-vien' },
  { label: 'Liên hệ', href: '/contact' },
];

export default async function AdminBannersPage() {
  const [banners, posts] = await Promise.all([getHomeBanners(), listPublishedPosts().catch(() => [])]);
  const links = [
    ...PAGE_LINKS,
    ...posts.map((p) => ({ label: `Bài viết: ${p.title}`, href: `/thu-vien/${p.slug}` })),
  ];

  return (
    <div>
      <PortalHeader
        title="Banner trang chủ"
        description="Banner lớn trượt (tối đa 6 slide) và 4 banner nhỏ bên dưới. Tải ảnh, đặt chữ và chọn link dẫn tới trang hoặc bài viết. Bấm Lưu là trang chủ cập nhật ngay."
        action={
          <Button asChild variant="outline">
            <Link href="/" target="_blank" rel="noopener noreferrer">
              Xem trang chủ
            </Link>
          </Button>
        }
      />
      <BannerEditor initial={banners} links={links} />
    </div>
  );
}
