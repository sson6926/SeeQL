# Tài liệu dự án Frontend (SeeQL)

Tài liệu này giúp nắm bắt nhanh về kiến trúc thư mục cũng như các thư viện cốt lõi đang được sử dụng trong dự án.

## 1. Cấu trúc thư mục (Directory Structure)

Dự án được sắp xếp theo cấu trúc module hóa trong thư mục `src/`, cụ thể như sau:

```text
src/
 ├── assets/      # Chứa các tài nguyên tĩnh như hình ảnh, fonts, icons...
 ├── constants/   # Các hằng số, enum, config dùng chung toàn dự án
 ├── hooks/       # Custom React Hooks dùng chung tự định nghĩa (vd: useAuth, useWindowSize...)
 ├── pages/       # Các component cấp cao nhất, đóng vai trò là các màn hình (views) của ứng dụng
 ├── routes/      # Cấu hình routing (đường dẫn URL) cho các pages (react-router-dom)
 ├── services/    # Chứa các file xử lý gọi API giao tiếp với backend (sử dụng axios)
 ├── stores/      # Quản lý Global State của ứng dụng bằng Zustand (vd: authStore, themeStore)
 ├── ui/          # Các UI components dùng chung, có thể tái sử dụng (Button, Modal, Input...)
 ├── utils/       # Các hàm helper, tiện ích hỗ trợ (format ngày tháng, xử lý chuỗi...)
 ├── App.jsx      # Component gốc (Root Component) của toàn bộ ứng dụng
 └── main.jsx     # File entry point, khởi tạo React và gắn vào DOM
```

## 2. Các thư viện được sử dụng

Dưới đây là bảng tổng hợp các thư viện đã được cài đặt trong dự án (dựa theo file `package.json`), kèm theo vai trò của chúng để mọi người dễ dàng tra cứu:

| Thư viện                                                     | Nhóm / Vai trò | Mô tả ngắn gọn                                                                             |
| :------------------------------------------------------------- | :--------------- | :--------------------------------------------------------------------------------------------- |
| **`react`**, **`react-dom`**                   | Core Framework   | Thư viện cốt lõi để xây dựng giao diện người dùng theo component.                  |
| **`react-router-dom`**                                 | Routing          | Quản lý điều hướng (routing) cho ứng dụng Single Page Application.                     |
| **`@mui/material`**, **`@mui/icons-material`** | UI Components    | Bộ thư viện giao diện Material UI thiết kế sẵn và các icon đi kèm.                  |
| **`@mui/x-date-pickers`**                              | UI Components    | Component chọn ngày, giờ chuyên dụng của Material UI.                                    |
| **`@emotion/react`**, **`@emotion/styled`**    | Styling          | Công cụ CSS-in-JS (được Material UI sử dụng ngầm định để style).                   |
| **`@tanstack/react-query`**                            | Data Fetching    | Quản lý state cho gọi API, tự động xử lý caching, loading và đồng bộ dữ liệu.    |
| **`axios`**                                            | HTTP Client      | Thư viện Promise-based dùng để gọi API tương tác với backend.                        |
| **`zustand`**                                          | State Management | Thư viện quản lý Global State siêu nhẹ, dễ dùng (lưu thông tin user, theme...).      |
| **`react-hook-form`**                                  | Form Management  | Xử lý form hiệu suất cao, dễ sử dụng và giảm thiểu re-render cho React.              |
| **`zod`**                                              | Validation       | Khai báo schema và kiểm tra tính hợp lệ của dữ liệu nhập vào.                       |
| **`@hookform/resolvers`**                              | Validation       | Cầu nối giúp tích hợp các thư viện validation (như Zod) vào react-hook-form.         |
| **`dayjs`**                                            | Utilities        | Thư viện xử lý, tính toán và định dạng ngày tháng siêu nhẹ.                      |
| **`vite`**, **`@vitejs/plugin-react`**         | Dev / Build Tool | Công cụ build thế hệ mới, giúp khởi động server dev nhanh và đóng gói ứng dụng. |
| **`eslint`** (và các plugins)                        | Dev / Linter     | Phân tích code, phát hiện lỗi cú pháp và đảm bảo chuẩn quy tắc viết code.        |
| **`@types/react`**, **`@types/react-dom`**     | Dev / TypeScript | Định nghĩa kiểu dữ liệu giúp các IDE (VSCode) gợi ý code (IntelliSense) tốt hơn.   |
