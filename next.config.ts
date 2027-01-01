import type { NextConfig } from 'next';

/**
 * BẢN TỐI GIẢN (một sân 9 hố, không tài khoản khách).
 * Trang tài khoản khách chỉ bị ẨN bằng chuyển hướng tạm thời (307); trang đã gộp vào
 * trang mới chuyển hướng vĩnh viễn (308). Code trang cũ vẫn còn.
 * Đổi thành `false` để mở lại toàn bộ trang cũ.
 */
const SIMPLE_SITE = true;

/** `permanent: true` = trang cũ đã gộp hẳn vào trang mới (308) → Google chuyển uy tín sang trang mới. */
const HIDDEN_ROUTES: { source: string; destination: string; permanent?: boolean }[] = [
  // Tài khoản khách
  { source: '/login', destination: '/' },
  { source: '/register', destination: '/' },
  { source: '/forgot-password', destination: '/' },
  { source: '/reset-password', destination: '/' },
  { source: '/dashboard/:path*', destination: '/' },
  { source: '/coach-portal/:path*', destination: '/' },
  // Gộp vào trang mới
  { source: '/booking', destination: '/dat-lich', permanent: true },
  { source: '/bang-gia', destination: '/choi-golf', permanent: true },
  { source: '/san-golf/:path*', destination: '/choi-golf', permanent: true },
  { source: '/experience/:path*', destination: '/choi-golf', permanent: true },
  { source: '/academy/:path*', destination: '/hoc-golf', permanent: true },
  { source: '/coaches/:path*', destination: '/hoc-golf', permanent: true },
  { source: '/food-and-lounge', destination: '/nha-hang', permanent: true },
  { source: '/corporate', destination: '/nha-hang', permanent: true },
  { source: '/membership', destination: '/choi-golf#goi-hoi-vien', permanent: true },
  { source: '/vouchers', destination: '/khuyen-mai', permanent: true },
  { source: '/events/:path*', destination: '/khuyen-mai', permanent: true },
  // Không còn dùng
  { source: '/golf-tour', destination: '/', permanent: true },
  { source: '/partner', destination: '/', permanent: true },
];

const nextConfig: NextConfig = {
  reactStrictMode: true,
  async redirects() {
    // www.lotusgolfcenter.com → lotusgolfcenter.com (một địa chỉ duy nhất cho Google).
    const www = {
      source: '/:path*',
      has: [{ type: 'host' as const, value: 'www.lotusgolfcenter.com' }],
      destination: 'https://lotusgolfcenter.com/:path*',
      permanent: true,
    };
    if (!SIMPLE_SITE) return [www];
    return [www, ...HIDDEN_ROUTES.map((r) => ({ ...r, permanent: r.permanent ?? false }))];
  },
  poweredByHeader: false,
  // Bắt lỗi link chết ngay khi typecheck/build.
  typedRoutes: false,
  compress: true,
  images: {
    // Ảnh demo hiện là asset tĩnh trong /public/images (sinh bằng scripts/generate-images.mjs).
    // Khi thay bằng ảnh thật từ CDN, chỉ cần bổ sung host vào remotePatterns bên dưới.
    remotePatterns: [
      { protocol: 'https', hostname: 'images.unsplash.com' },
      { protocol: 'https', hostname: 'cdn.lotusgolf.vn' },
    ],
    formats: ['image/avif', 'image/webp'],
    deviceSizes: [360, 480, 640, 768, 1024, 1280, 1536, 1920],
    qualities: [60, 75, 90],
  },
  async headers() {
    return [
      {
        // Tệp phông không đổi nội dung → cho trình duyệt giữ lâu dài.
        source: '/fonts/:path*',
        headers: [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }],
      },
      {
        source: '/:path*',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'X-DNS-Prefetch-Control', value: 'on' },
        ],
      },
    ];
  },
};

export default nextConfig;
