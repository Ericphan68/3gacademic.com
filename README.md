# Lotus Golf Center — Website

> **Golf thông minh. Dịch vụ từ trái tim. Kết nối bền vững.**

Website của Lotus Golf Center (https://lotusgolfcenter.com): hệ sinh thái golf đô thị gồm sân tập,
học viện, huấn luyện viên, hội viên, voucher, sự kiện, golf doanh nghiệp, Golf Tour và F&B.

Dự án gồm ba phần chạy chung trên một ứng dụng Next.js:

- **Website public** — giới thiệu dịch vụ, đặt lịch, mua voucher, đăng ký sự kiện, đặt món F&B.
- **Khu khách hàng** (`/dashboard`) — tài khoản thật (đăng ký, xác nhận email, đăng nhập), ví,
  lịch đặt, voucher, buổi học, sự kiện, hồ sơ.
- **Khu quản trị** (`/admin`) — quản lý nội dung, danh mục, đơn hàng, khách hàng và duyệt giao dịch,
  phân quyền theo vai trò (RBAC).

Dữ liệu lưu trong **PostgreSQL** qua **Prisma**. Các nghiệp vụ có tiền (đặt sân, voucher, sự kiện,
F&B, hội viên, nạp ví) được xử lý và trừ ví **ở server**.

---

## 1. Công nghệ

| Nhóm | Công nghệ |
| --- | --- |
| Framework | Next.js 16 (App Router, Server Components mặc định, `src/proxy.ts`) |
| Ngôn ngữ | TypeScript strict mode |
| Database | PostgreSQL + Prisma 6 |
| Xác thực | JWT (jose) trong HttpOnly cookie + bcrypt — tách riêng phiên admin và phiên khách |
| Email | Brevo (xác nhận email, quên mật khẩu) |
| Styling | Tailwind CSS v4 (`@theme` tokens trong `globals.css`) |
| UI | Bộ component riêng dựng trên Radix UI |
| Icon | lucide-react (import theo tên qua `icon-registry`) |
| Animation | Framer Motion + CSS keyframes, tôn trọng `prefers-reduced-motion` |
| Form | React Hook Form + Zod (Zod cũng dùng để validate ở API) |
| State phía client | Zustand (`persist` vào localStorage — chỉ làm cache giao diện) |
| Ngày giờ / Biểu đồ / Toast | date-fns (locale `vi`) · Recharts · Sonner |
| Chất lượng | ESLint (eslint-config-next) + Prettier + `tsc --noEmit` |

> **Lưu ý:** Next.js 16 có nhiều thay đổi so với các bản trước (ví dụ `middleware.ts` → `proxy.ts`).
> Trước khi viết code, đọc tài liệu đi kèm trong `node_modules/next/dist/docs/` (xem `AGENTS.md`).

---

## 2. Yêu cầu môi trường

- **Node.js `>= 20.9.0`** (khuyến nghị Node 22 LTS), npm 10+
- Một database **PostgreSQL** (Hostinger, Neon, Supabase, Railway…)
- (Tuỳ chọn) Tài khoản **Brevo** để gửi email

---

## 3. Chạy ở máy cá nhân

```bash
npm install
```

`npm install` tự chạy `prisma generate`.

Tạo file `.env` ở thư mục gốc và điền các biến ở **mục 5** (tối thiểu `DATABASE_URL`, `DIRECT_URL`,
`ADMIN_SESSION_SECRET`). Có thể bắt đầu từ `.env.example`:

```bash
cp .env.example .env
```

Tạo bảng và nạp dữ liệu hệ thống:

```bash
npm run db:deploy
```

```bash
npm run db:seed
```

Tạo tài khoản Super Admin (đọc `SUPER_ADMIN_EMAIL`, `SUPER_ADMIN_PASSWORD`, `SUPER_ADMIN_NAME`):

```bash
npm run create-admin
```

Chạy môi trường phát triển rồi mở http://localhost:3000 (khu quản trị: http://localhost:3000/admin/login):

```bash
npm run dev
```

Build và chạy bản production ở máy (`next start` tự đọc biến `PORT`):

```bash
npm run build
```

```bash
npm run start
```

---

## 4. Toàn bộ script

| Script | Mục đích |
| --- | --- |
| `npm run dev` | Chạy môi trường phát triển |
| `npm run build` | `prisma generate` rồi build bản production |
| `npm run start` | Chạy server production (đọc `process.env.PORT`) |
| `npm run lint` / `lint:fix` | Kiểm tra / tự sửa lỗi ESLint |
| `npm run typecheck` | Sinh route types rồi `tsc --noEmit` |
| `npm run format` / `format:check` | Định dạng / kiểm tra định dạng bằng Prettier |
| `npm run verify` | Chạy lần lượt lint → typecheck → build |
| `npm run db:generate` | Sinh Prisma Client |
| `npm run db:migrate` | Tạo & áp migration mới (development) |
| `npm run db:deploy` | Áp migration lên DB (production) |
| `npm run db:seed` | Seed dữ liệu hệ thống (idempotent, chạy lại an toàn) |
| `npm run db:studio` | Mở Prisma Studio |
| `npm run create-admin` | Tạo/cập nhật Super Admin từ biến môi trường |
| `npm run fetch:photos` | Tải lại bộ ảnh từ Unsplash vào `public/images` |
| `npm run generate:images` | Sinh bộ ảnh minh hoạ dự phòng (không cần mạng) |

---

## 5. Biến môi trường

Không commit `.env` / `.env.local` (đã có trong `.gitignore`).

| Biến | Bắt buộc | Mô tả |
| --- | --- | --- |
| `DATABASE_URL` | Có | Chuỗi kết nối PostgreSQL |
| `DIRECT_URL` | Có | Kết nối trực tiếp cho migration (không qua pooler). Nếu không dùng pooler, đặt giống `DATABASE_URL` |
| `ADMIN_SESSION_SECRET` | Có | Bí mật ký phiên admin (≥ 32 ký tự). Cũng dùng cho phiên khách nếu không đặt `CUSTOMER_SESSION_SECRET` |
| `ADMIN_SESSION_TTL` | Không | Thời hạn phiên admin (giây), mặc định 8 giờ |
| `CUSTOMER_SESSION_SECRET` | Không | Bí mật riêng cho phiên khách hàng |
| `CUSTOMER_SESSION_TTL` | Không | Thời hạn phiên khách (giây), mặc định 30 ngày |
| `NEXT_PUBLIC_SITE_URL` | Có (production) | URL công khai, dùng cho canonical, sitemap, Open Graph và link trong email |
| `NEXT_PUBLIC_HOTLINE` | Không | Hotline hiển thị trên website |
| `NEXT_PUBLIC_CONTACT_EMAIL` | Không | Email liên hệ hiển thị |
| `NEXT_PUBLIC_ZALO_URL` | Không | Link kênh Zalo |
| `BREVO_API_KEY` | Không | API key Brevo. Thiếu biến này thì **không gửi email** và đăng ký **không yêu cầu** xác nhận email |
| `BREVO_SENDER_EMAIL` | Không | Email người gửi đã xác thực trong Brevo (đi cùng `BREVO_API_KEY`) |
| `BREVO_SENDER_NAME` | Không | Tên người gửi, mặc định `Lotus Golf Center` |
| `SUPER_ADMIN_EMAIL` / `SUPER_ADMIN_PASSWORD` / `SUPER_ADMIN_NAME` | Chỉ khi chạy `create-admin` | Tài khoản Super Admin đầu tiên |
| `PORT` | Không | Cổng chạy server production (Hostinger tự cấp) |

Sinh secret ngẫu nhiên:

```bash
node -e "console.log(require('crypto').randomBytes(48).toString('base64url'))"
```

---

## 6. Bản đồ route

### Website public
`/` · `/experience` · `/experience/[slug]` · `/bang-gia` · `/booking` · `/academy` · `/academy/ai` ·
`/coaches` · `/coaches/[slug]` · `/membership` · `/vouchers` · `/events` · `/events/[slug]` ·
`/san-golf` · `/san-golf/an-phu-lotus` · `/corporate` · `/golf-tour` · `/food-and-lounge` ·
`/thu-vien` · `/thu-vien/[slug]` · `/about` · `/contact` · `/faq` · `/partner` ·
`/chinh-sach-hop-tac` · `/privacy` · `/terms` · trang 404

### Xác thực khách hàng
`/login` · `/register` · `/forgot-password` · `/reset-password`

### Khu khách hàng
`/dashboard` · `/dashboard/bookings` · `/dashboard/membership` · `/dashboard/wallet` ·
`/dashboard/vouchers` · `/dashboard/lessons` · `/dashboard/events` · `/dashboard/profile`

### Khu quản trị (bảo vệ bởi `src/proxy.ts`)
`/admin/login` · `/admin` · `/admin/bookings` · `/admin/experiences` · `/admin/memberships` ·
`/admin/vouchers` · `/admin/events` · `/admin/event-registrations` · `/admin/food-orders` ·
`/admin/coaches` · `/admin/content` · `/admin/posts` · `/admin/faq` · `/admin/registrations` ·
`/admin/topups` · `/admin/customers` · `/admin/settings`

### Coach Portal (đang ẩn)
`/coach-portal` và các trang con — giao diện dùng dữ liệu mẫu, chưa mở cho tài khoản thật.

### API
- `src/app/api/auth/*` — đăng ký, đăng nhập, đăng xuất, xác nhận email, quên/đặt lại mật khẩu
- `src/app/api/{bookings,wallet,vouchers,events,membership,fnb,profile,leads}` — nghiệp vụ của khách
- `src/app/api/admin/*` — nghiệp vụ quản trị (kiểm tra phiên + quyền ở từng route)
- `src/app/api/media/[id]` — phục vụ ảnh đã tải lên (lưu trong DB)

### Tệp hệ thống
`/sitemap.xml` · `/robots.txt`

---

## 7. Kiến trúc thư mục

```
prisma/
├── schema.prisma               # Toàn bộ schema PostgreSQL
├── migrations/                 # Migration (prisma migrate)
└── seed.mjs                    # Seed dữ liệu hệ thống
scripts/                        # create-admin, fetch-photos, generate-images
src/
├── app/
│   ├── (site)/                 # Website public — SiteShell (header/footer/assistant)
│   ├── (auth)/                 # Đăng nhập/đăng ký/quên mật khẩu
│   ├── (portal)/               # /dashboard, /admin, /coach-portal — layout sidebar
│   ├── api/                    # Route handlers (server)
│   ├── layout.tsx · not-found.tsx · robots.ts · sitemap.ts · globals.css
├── proxy.ts                    # Chặn /admin/* khi chưa có phiên admin hợp lệ
├── server/                     # Code CHỈ chạy ở server
│   ├── db.ts                   # Prisma singleton
│   ├── rbac.ts                 # Nguồn sự thật về role & quyền
│   ├── auth/                   # Phiên admin & khách (JWT cookie), băm mật khẩu
│   ├── email/brevo.ts          # Gửi email qua Brevo
│   └── services/               # Nghiệp vụ đọc/ghi DB (booking, ví, voucher, sự kiện…)
├── components/                 # ui/, common/, layout/, cards/, home/, dashboard/, admin/
├── features/                   # Logic theo nghiệp vụ (client component), gồm features/admin/
├── data/                       # Dữ liệu gốc (mock) — nền để ghép với dữ liệu từ DB
├── services/                   # Service phía client: catalog, pricing
├── store/                      # Zustand store (cache giao diện)
├── hooks/ · lib/ · constants/ · types/
```

Giải thích chi tiết: [`docs/project-structure.md`](docs/project-structure.md) ·
Database & RBAC: [`docs/database.md`](docs/database.md).

### Nguyên tắc kiến trúc

1. **Quyết định nằm ở server.** Giá, số dư ví, tồn kho voucher, số chỗ sự kiện và quyền admin đều
   được kiểm tra ở API/service phía server. Frontend chỉ hiển thị và ẩn/hiện UI.
2. **Ghép DB lên dữ liệu gốc.** Các service danh mục (`voucherService`, `eventService`,
   `coachService`, `membershipService`, `experienceService`…) lấy phần quản trị được từ DB, ghép lên
   dữ liệu trong `src/data`, và **tự quay về dữ liệu gốc nếu DB lỗi** — trang public không bị vỡ.
3. **Mẫu một tính năng admin:** trang server component trong `app/(portal)/admin/*` gọi service →
   truyền dữ liệu cho `features/admin/*-manager.tsx` → component gọi `app/api/admin/*` → route kiểm
   tra `getAdminSession()` + `roleHasPermission()`, validate bằng Zod, ghi DB rồi `revalidatePath()`
   để trang public cập nhật ngay.
4. **Server Component là mặc định.** Chỉ thêm `'use client'` khi cần state/event/browser API.
5. **Không hard-code đường dẫn ảnh tĩnh.** Ảnh trong `public/images` đi qua `constants/media.ts`.

---

## 8. Tính năng chính

### Website public
- **Đặt lịch** (`/booking`): nhiều bước, chọn trải nghiệm/ngày/giờ/khu/HLV/dịch vụ thêm/voucher/ví.
  Đơn được lưu ở server theo cách nguyên tử, chống trùng lịch HLV, trừ ví thật.
- **Hội viên**: các hạng, bảng so sánh, máy tính tiết kiệm dùng số liệu gói từ DB. Đăng ký trả bằng
  ví (kích hoạt ngay) hoặc chuyển khoản (chờ admin duyệt).
- **Voucher**: mua voucher trừ ví và trừ kho thật; voucher đã mua hiện trong Dashboard.
- **Sự kiện**: đăng ký lưu DB, đếm chỗ thật, chống đăng ký trùng.
- **F&B**: đặt món lưu DB (bếp/admin nhận đơn), trừ ví thật.
- **Thư Viện** (`/thu-vien`): blog do admin tự đăng, có chèn ảnh.
- **Liên hệ / Doanh nghiệp / Golf Tour**: form gửi yêu cầu vào DB cho admin xem.
- Trải nghiệm, Academy, HLV, Sân golf, Bảng giá, Về Lotus, FAQ, Đối tác, chính sách.

### Tài khoản khách hàng
Đăng ký → xác nhận email (khi đã cấu hình Brevo) → đăng nhập. Quên mật khẩu gửi link đặt lại qua
email. Admin có thể đặt lại mật khẩu cho khách. Dữ liệu client được xoá khi đổi/đăng xuất tài khoản.

### Dashboard khách hàng
Tổng quan · Lịch đặt (đọc từ DB, huỷ/đổi lịch thật) · Hội viên · Ví (nạp ví tạo yêu cầu, **tiền chỉ
vào ví sau khi admin duyệt**) · Voucher đã mua · Buổi học (đơn có HLV) · Sự kiện · Hồ sơ (lưu DB).

### Khu quản trị
Đăng nhập riêng tại `/admin/login`, 7 vai trò (`SUPER_ADMIN, ADMIN, MANAGER, RECEPTION,
COACH_MANAGER, MARKETING, ACCOUNTING`). Các trang:

| Trang | Chức năng |
| --- | --- |
| Tổng quan | Số liệu nhanh |
| Booking | Xem và cập nhật đơn đặt lịch |
| Gói trải nghiệm | Sửa tên, mô tả, giá, thời lượng, số khách, nổi bật, ẩn/hiện |
| Hội viên | Sửa các hạng, ẩn/hiện từng hạng |
| Voucher | Thêm mới, sửa, ẩn/hiện, xem “đã bán X/tổng” |
| Sự kiện / Đăng ký SK | Thêm/sửa sự kiện, xem danh sách người đăng ký |
| Đơn F&B | Xem đơn món |
| Huấn luyện viên | Thêm/sửa HLV, tải ảnh đại diện |
| Nội dung / Thư Viện / FAQ | CMS nội dung trang, bài viết blog, FAQ |
| Đăng ký | Duyệt yêu cầu đăng ký hội viên (chuyển khoản) |
| Nạp ví | Duyệt yêu cầu nạp ví |
| Khách hàng | Danh sách khách, đặt lại mật khẩu |
| Cấu hình | Thông tin chung (hotline, email, địa chỉ, giờ mở cửa), mạng xã hội, tài khoản ngân hàng nhận chuyển khoản |

Ảnh admin tải lên được nén ở trình duyệt xuống dưới ~200KB (`src/lib/image-upload.ts`, giới hạn
cứng 1MB ở server), lưu trong bảng `ImageBlob` và phục vụ qua `/api/media/[id]`.

### Xuyên suốt
Chuyển ngôn ngữ VI/EN · Giao diện sáng/tối · Tìm kiếm toàn site · Lotus Smart Assistant (kịch bản
cố định, **không phải AI**) · Toast · Loading/empty/error state · Breadcrumb · Mobile navigation.

---

## 9. Phần vẫn dùng dữ liệu mẫu hoặc minh hoạ

| Khu vực | Hiện trạng |
| --- | --- |
| Nội dung gốc của danh mục (ảnh, nhóm, lịch trình, điều lệ…) | `src/data/*`, DB chỉ ghi đè phần admin quản trị được |
| Thực đơn F&B, gói doanh nghiệp, Golf Tour, testimonial | `src/data/*` (đơn F&B và yêu cầu thì đã lưu DB) |
| Lịch trống & khung giờ | Sinh bằng thuật toán xác định — `src/lib/availability.ts` |
| Coach Portal | Dữ liệu mẫu — `src/data/coach-portal.ts`, đang ẩn |
| QR code | Ma trận minh hoạ, **không quét được** — `DemoQrCode` trong `src/components/ui/misc.tsx` |
| Smart Assistant | Kịch bản cố định — `src/components/layout/smart-assistant.tsx` |
| Thanh toán online | Chưa tích hợp cổng thanh toán; dùng ví và chuyển khoản có duyệt |

---

## 10. Deploy lên Hostinger (Node.js)

Hướng dẫn từng bước: [`docs/deployment-hostinger.md`](docs/deployment-hostinger.md).

Tóm tắt:

| Mục | Giá trị |
| --- | --- |
| Node version | `22.x` (tối thiểu `20.9`) |
| Application startup file | `node_modules/next/dist/bin/next` với tham số `start` |
| Build command | `npm ci && npm run build` |
| Start command | `npm run start` |
| Environment variables | Các biến ở mục 5 (`NEXT_PUBLIC_SITE_URL=https://lotusgolfcenter.com`, `NODE_ENV=production`…) |
| Port | Do Hostinger cấp qua `PORT` — **không hard-code** |

Khi có migration mới, chạy `npm run db:deploy` **trước** khi khởi động lại app. Không bao giờ chạy
`prisma migrate reset` trên production. Backup/restore xem [`docs/database.md`](docs/database.md).

---

## 11. Quy trình làm việc

Trước khi commit, chạy:

```bash
npm run lint && npm run typecheck
```

Quy ước commit (Conventional Commits):

```
feat(booking): thêm bước chọn dịch vụ bổ sung
fix(header): sửa tràn ngang ở màn hình 1280px
chore(deps): cập nhật dependency
```

Khi sửa `prisma/schema.prisma`, tạo migration bằng `npm run db:migrate` và commit cả thư mục
`prisma/migrations`. Chi tiết: [`CONTRIBUTING.md`](CONTRIBUTING.md).

---

## 12. SEO, Accessibility và hiệu suất

**SEO**: metadata riêng từng trang (title, description, canonical, Open Graph, Twitter Card) ·
`sitemap.xml` gồm cả route động · `robots.txt` chặn index `/dashboard`, `/admin`, `/coach-portal` và
trang đăng nhập · structured data `LocalBusiness`, `Event`, `FAQPage`, `BreadcrumbList`.

**Accessibility**: HTML semantic · label cho mọi input · focus ring nhất quán · ARIA đúng ngữ cảnh ·
alt text · vùng chạm tối thiểu 44px · skip-link · tôn trọng `prefers-reduced-motion`.

**Hiệu suất**: Server Component mặc định · `next/image` (AVIF/WebP) · `next/font` subset
`vietnamese` · icon import theo tên · ảnh nén sẵn.

---

## 13. Bảo mật

- Không có secret trong source; mọi secret đặt qua biến môi trường.
- Mật khẩu băm bằng bcrypt; phiên là JWT trong HttpOnly cookie, admin và khách dùng cookie riêng.
- `/admin/*` bị chặn ở `src/proxy.ts`; mỗi API admin kiểm tra lại phiên và quyền theo `src/server/rbac.ts`.
- Mọi API validate dữ liệu bằng Zod; số dư, giá và tồn kho chỉ tính ở server.
- Nạp ví và đăng ký hội viên bằng chuyển khoản chỉ có hiệu lực sau khi admin duyệt.
- Header bảo mật cơ bản (`X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`) trong `next.config.ts`.

---

## 14. Tài liệu liên quan

- [`docs/project-structure.md`](docs/project-structure.md) — kiến trúc chi tiết
- [`docs/database.md`](docs/database.md) — database, RBAC, backup
- [`docs/deployment-hostinger.md`](docs/deployment-hostinger.md) — deploy từng bước
- [`CONTRIBUTING.md`](CONTRIBUTING.md) — quy ước làm việc
- [`CHANGELOG.md`](CHANGELOG.md) — lịch sử phiên bản

---

© 2026 Lotus Golf Center.
