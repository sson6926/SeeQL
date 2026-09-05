# Tài liệu dự án Frontend (SeeQL)

Tài liệu này giúp nắm bắt nhanh về kiến trúc thư mục, hệ thống Theme, quy ước đường dẫn alias cũng như các thư viện cốt lõi đang được sử dụng trong dự án.

---

## 1. Cấu trúc thư mục (Directory Structure)

Dự án được sắp xếp theo cấu trúc module hóa trong thư mục `src/`, cụ thể như sau:

```text
src/
 ├── assets/      # Chứa tài nguyên tĩnh như hình ảnh, fonts, logo SEEQL...
 ├── constants/   # Các hằng số, API endpoints, thông báo string dùng chung
 ├── hooks/       # Custom React Hooks tự định nghĩa (useThemeMode, useAppSnackbar, useEmailCooldown...)
 ├── layouts/     # Các khung layout chung (SidebarLayout, ProblemCreationStepLayout...)
 ├── pages/       # Các màn hình (views) của ứng dụng
 │    ├── auth/   # Các màn hình xác thực (SignIn, SignUp, ForgotPassword...)
 │    ├── public/ # Các màn hình công cộng (LandingPage, LandingFooter...)
 │    └── sample/ # Màn hình giới thiệu & demo component (EditorSample, SidebarSample, SampleComponent...)
 ├── routes/      # Cấu hình routing cho các pages (react-router-dom)
 ├── services/    # Các hàm xử lý gọi API giao tiếp với backend (axios)
 ├── stores/      # React Context quản lý Global State (ThemeContext, SidebarContext, LoadingBackdropContext)
 ├── theme/       # Hệ thống Design System & Theme tách module
 │    ├── palette.js     # Khai báo màu sắc Light / Dark Mode, Alert & Input colors
 │    ├── typography.js  # Khai báo font chữ và cấu hình typography
 │    ├── components.js  # Style overrides cho các MUI Components (Alert, Input, Button...)
 │    └── index.js       # Khởi tạo theme và export module chính
 ├── ui/          # Các UI components tái sử dụng (Navbar, Drawer/Sidebar, Editor, Cards, Buttons...)
 ├── utils/       # Các hàm helper, tiện ích hỗ trợ (format ngày tháng, xử lý ảnh Base64...)
 ├── App.css      # Custom styles và CSS dùng chung toàn dự án
 ├── App.jsx      # Component gốc (Root Component) của ứng dụng
 ├── AppProviders.jsx # Khởi tạo các context providers toàn cục
 └── main.jsx     # File entry point, khởi tạo React và gắn vào DOM
```

---

## 2. Đường dẫn viết tắt (Path Aliases)

Dự án đã cấu hình alias trong `jsconfig.json` và `vite.config.js`:

| Alias | Thư mục trỏ tới | Mô tả |
| :--- | :--- | :--- |
| `@assets/*` | `src/assets/*` | Tài nguyên tĩnh, hình ảnh |
| `@constants/*` | `src/constants/*` | Hằng số cấu hình, endpoints |
| `@hooks/*` | `src/hooks/*` | Custom Hooks |
| `@http/*` | `src/utils/http/*` | HTTP client / Axios instance |
| `@layouts/*` | `src/layouts/*` | Các layout chính của trang |
| `@pages/*` | `src/pages/*` | Các trang màn hình |
| `@routes/*` | `src/routes/*` | Cấu hình router |
| `@services/*` | `src/services/*` | Tầng gọi API services |
| `@stores/*` | `src/stores/*` | Context & State stores |
| `@themes/*` | `src/theme/*` | Module theme & palette màu sắc |
| `@ui/*` | `src/ui/*` | Thư viện Component tái sử dụng |
| `@utils/*` | `src/utils/*` | Hàm tiện ích |

---

## 3. Các thư viện được sử dụng

Dưới đây là bảng tổng hợp các thư viện chính trong dự án:

| Thư viện | Nhóm / Vai trò | Mô tả ngắn gọn |
| :--- | :--- | :--- |
| **`react`**, **`react-dom`** | Core Framework | Thư viện cốt lõi xây dựng giao diện người dùng (React v19). |
| **`react-router-dom`** | Routing | Quản lý điều hướng cho Single Page Application. |
| **`@mui/material`**, **`@mui/icons-material`** | UI Components | Bộ giao diện Material UI và thư viện Icon đồng bộ. |
| **`@mui/x-date-pickers`** | UI Components | Component chọn ngày giờ chuyên dụng của Material UI. |
| **`@emotion/react`**, **`@emotion/styled`** | Styling | Công cụ CSS-in-JS hỗ trợ style cho Material UI. |
| **`@monaco-editor/react`** | Code Editor | Trình soạn thảo mã nguồn VS Code (dùng cho SQL & Code Runner). |
| **`react-markdown`**, **`remark-gfm`** | Markdown Viewer | Render nội dung Markdown chuẩn GitHub Flavored Markdown. |
| **`rehype-highlight`**, **`highlight.js`** | Syntax Highlighting | Tô màu cú pháp code blocks trong Markdown Preview. |
| **`rehype-raw`** | Markdown Plugin | Hỗ trợ parse HTML an toàn trong Markdown rendering. |
| **`@tanstack/react-query`** | Data Fetching | Quản lý state API, tự động caching và đồng bộ dữ liệu. |
| **`axios`** | HTTP Client | Gọi REST API tương tác với Backend. |
| **`react-hook-form`** | Form Control | Quản lý biểu mẫu hiệu năng cao. |
| **`zod`**, **`@hookform/resolvers`** | Validation | Khai báo schema và kiểm tra tính hợp lệ dữ liệu. |
| **`notistack`** | UI Feedback | Hiển thị thông báo Toast / Snackbar nổi bật. |
| **`dayjs`** | Utilities | Xử lý và định dạng ngày giờ. |
| **`vite`**, **`@vitejs/plugin-react`** | Dev Tools | Công cụ build và dev server tốc độ cao. |
| **`eslint`** (và các plugins) | Dev Tools | Phân tích code và đảm bảo chuẩn quy tắc lập trình. |
