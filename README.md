# 🍔 FasterFoodOrderSystem - Frontend

Hệ thống Frontend đặt đồ ăn nhanh hiện đại, hiệu năng cao được xây dựng bằng **React 19**, **TypeScript**, **Vite** và áp dụng kiến trúc chuẩn **Feature-Sliced Design (FSD)**.

---

## 📌 Giới thiệu dự án

**FasterFoodOrderSystem-FE** là giao diện người dùng cho ứng dụng đặt đồ ăn nhanh. Dự án được thiết kế với tiêu chí:
- ⚡ **Tốc độ phản hồi cực nhanh** nhờ sử dụng Vite làm công cụ build.
- 🧩 **Dễ dàng mở rộng & bảo trì** nhờ áp dụng mô hình kiến trúc Feature-Sliced Design (FSD).
- 🔒 **An toàn kiểu dữ liệu** tối đa với TypeScript.
- 🎨 **Giao diện linh hoạt & tùy biến** hỗ trợ hệ thống Đổi Theme (Red/Yellow theme).

---

## 🛠️ Công nghệ sử dụng (Tech Stack)

| Công nghệ | Thư viện / Công cụ | Mô tả |
| :--- | :--- | :--- |
| **Core Framework** | React 19, TypeScript 6 | Thư viện giao diện & ngôn ngữ định kiểu an toàn |
| **Build Tool** | Vite 8 | Công cụ đóng gói & chạy dev server siêu nhanh |
| **Routing** | React Router v7 | Điều hướng trang & hỗ trợ Lazy Loading trang |
| **Styling** | Sass (SCSS embedded) | Viết CSS nâng cao với biến, mixin và theme |
| **Code Quality** | ESLint 10 | Kiểm tra chuẩn mã nguồn và bắt lỗi sớm |

---

## 📂 Kiến trúc dự án (Feature-Sliced Design - FSD)

Dự án tổ chức mã nguồn theo mô hình **Feature-Sliced Design (FSD)**. Mô hình này chia ứng dụng thành 6 lớp (layers) từ cao xuống thấp:

```text
src/
├── 1. app/        # Cấu hình toàn bộ ứng dụng (Providers, Router, Global Styles, Layouts)
├── 2. pages/      # Các trang chính của ứng dụng (HomePage, LoginPage, MenuPage, CartPage,...)
├── 3. widgets/    # Các khối giao diện phức tạp, kết hợp từ nhiều features/entities (Header, Sidebar,...)
├── 4. features/   # Tương tác người dùng mang lại giá trị nghiệp vụ (AddToCart, FilterFood, Search,...)
├── 5. entities/   # Các đối tượng nghiệp vụ cốt lõi (User, Food, Order, Category,...)
└── 6. shared/     # Tài nguyên dùng chung cấp thấp (Button UI, ThemeContext, Route paths, utils,...)
```

### 💡 Quy tắc phụ thuộc trong FSD:
> Một lớp **chỉ được phép import** các tài nguyên từ các lớp **bên dưới nó**. Ví dụ: `pages` có thể import `widgets`, `features`, `entities`, `shared`, nhưng `shared` **không bao giờ** được import từ `pages`.

---

## 🌲 Cấu trúc thư mục chi tiết

```text
FasterFoodOderSystem-FE/
├── public/                 # File tĩnh (favicon, hình ảnh công khai)
├── src/
│   ├── app/                # Khởi tạo ứng dụng
│   │   ├── providers/      # Các Provider bao bọc app (Theme, Router)
│   │   ├── styles/         # Global SCSS, reset CSS, định nghĩa Themes (red, yellow)
│   │   └── App.tsx         # Component gốc ứng dụng
│   ├── pages/              # Các trang giao diện
│   │   ├── Home/           # Trang chủ (kèm async lazy load)
│   │   ├── Login/          # Trang đăng nhập (kèm async lazy load)
│   │   ├── menu/           # Trang thực đơn
│   │   └── cart/           # Trang giỏ hàng
│   ├── widgets/            # Các khối UI lớn tái sử dụng
│   ├── features/           # Xử lý tính năng (chức năng nghiệp vụ)
│   ├── entities/           # Thực thể nghiệp vụ (User, Product, Order...)
│   ├── shared/             # Dùng chung
│   │   ├── config/         # Cấu hình routerPaths, ThemeContext, useTheme...
│   │   └── ui/             # Reusable UI components (Button, Input, Modal...)
│   └── main.tsx            # Entry point chính của ứng dụng React
├── .gitignore              # Các file/thư mục Git bỏ qua
├── eslint.config.js        # Cấu hình ESLint
├── index.html              # Template HTML chính
├── package.json            # Thông tin dự án và danh sách thư viện
├── tsconfig.json           # Cấu hình TypeScript gốc
└── vite.config.ts          # Cấu hình Vite (gồm Path Alias `@` -> `./src`)
```

---

## ⚡ Hướng dẫn cài đặt & Chạy ứng dụng

### Yêu cầu môi trường:
- **Node.js**: `>= 18.0.0`
- **npm**: `>= 9.0.0` (hoặc `yarn` / `pnpm`)

### Các bước thực hiện:

1. **Clone dự án về máy:**
   ```bash
   git clone https://github.com/<your-username>/FasterFoodOderSystem-FE.git
   ```

2. **Di chuyển vào thư mục dự án:**
   ```bash
   cd FasterFoodOderSystem-FE
   ```

3. **Cài đặt các gói phụ thuộc (Dependencies):**
   ```bash
   npm install
   ```

4. **Chạy ứng dụng ở môi trường phát triển (Development):**
   ```bash
   npm run dev
   ```
   Sau khi chạy thành công, truy cập trình duyệt theo địa chỉ: `http://localhost:5173`

---

## 📜 Các lệnh khả dụng (Scripts)

| Lệnh | Mô tả |
| :--- | :--- |
| `npm run dev` | Chạy ứng dụng ở môi trường Development với Hot Reload (Vite) |
| `npm run build` | Kiểm tra kiểu TypeScript (`tsc -b`) và biên dịch dự án cho Production |
| `npm run preview` | Xem trước (preview) bản build Production ở localhost |
| `npm run lint` | Kiểm tra và phát hiện lỗi mã nguồn bằng ESLint |

---

## 🎨 Điểm nổi bật trong mã nguồn hiện tại

1. **Path Alias (`@/`):**
   Thay vì import tương đối phức tạp `../../shared/ui/Button`, bạn có thể viết ngắn gọn:
   ```typescript
   import Button from '@/shared/ui/Button';
   ```

2. **Hệ thống Theme Linh hoạt (Theme Provider):**
   Hỗ trợ chuyển đổi giao diện dễ dàng thông qua SCSS variables và React Context (`LOCAL_STORAGE_THEME_KEY` giúp lưu lựa chọn theme của người dùng vào LocalStorage):
   ```typescript
   import { useTheme } from '@/shared/config/theme/useTheme';

   const { theme, toggleTheme } = useTheme();
   ```

3. **Tối ưu Lazy Loading Trang (Async Page Loading):**
   Các trang trong `src/pages` hỗ trợ load bất đồng bộ (Code Splitting) giúp giảm dung lượng bundle ban đầu, tối ưu tốc độ tải trang.

---

## 🚀 Định hướng phát triển tiếp theo (Roadmap)

- [ ] Tích hợp API Backend (Axios / TanStack Query) để lấy dữ liệu thực đơn và người dùng.
- [ ] Quản lý trạng thái giỏ hàng & đăng nhập (Zustand hoặc Redux Toolkit).
- [ ] Hoàn thiện giao diện Trang chủ (Home), Thực đơn (Menu), Giỏ hàng (Cart) và Đặt hàng (Checkout).
- [ ] Tích hợp cổng thanh toán trực tuyến.
- [ ] Theo dõi trạng thái đơn hàng theo thời gian thực (Real-time Order Tracking).

---

## 👤 Tác giả

- **Họ và tên**: Kiệt
- **Vai trò**: Frontend Developer / Software Engineering Student
- **Lĩnh vực**: React • TypeScript • Feature-Sliced Design Architecture
- **GitHub**: [kietit2k6](https://github.com/kietit2k6)

---

⭐ Nếu bạn thấy dự án này hữu ích, hãy cho dự án một **Star** trên GitHub nhé!
