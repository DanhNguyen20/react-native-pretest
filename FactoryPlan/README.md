# Factory Plan – Điều độ sản xuất

Hệ thống web quản lý điều độ sản xuất xây dựng bằng Node.js, Express, MongoDB, EJS theo mô hình MVC.

## 1. Chức năng
- Đăng nhập và phân quyền: admin, planner, supervisor, operator.
- Dashboard tổng quan lệnh sản xuất, tổ máy, sản lượng.
- Quản lý lệnh sản xuất: tạo, tìm kiếm, lọc, cập nhật trạng thái.
- Quản lý tổ máy và năng lực theo ca.
- Điều độ công đoạn theo thứ tự và tổ máy.
- Ghi nhận sản lượng tốt/lỗi theo ca.
- Báo cáo thống kê sản lượng và trạng thái lệnh.
- REST API JSON dùng chung cho website và ứng dụng React Native.

## 2. Công nghệ
Node.js, Express, MongoDB, Mongoose, EJS, express-session, JWT, bcryptjs, express-validator.

## 3. Cài đặt trên Windows
1. Cài Node.js LTS và MongoDB Community hoặc tạo MongoDB Atlas.
2. Mở thư mục `backend` trong VS Code.
3. Chạy:
   ```bash
   npm install
   ```
4. Sao chép `.env.example` thành `.env`, sửa `MONGODB_URI` theo MongoDB của bạn.
5. Tạo dữ liệu mẫu:
   ```bash
   npm run seed
   ```
6. Chạy:
   ```bash
   npm run dev
   ```
7. Mở `http://localhost:3000`.

## 4. Tài khoản demo
- Admin: `admin@factory.local` / `123456`
- Planner: `planner@factory.local` / `123456`
- Operator: `operator@factory.local` / `123456`

Đổi mật khẩu/tài khoản demo trước khi triển khai công khai. Không dùng secret mặc định trong môi trường thật.

## 5. Cấu trúc
- `models/`: User, ProductionOrder, WorkCenter, Operation, ProductionLog.
- `controllers/`: xử lý nghiệp vụ.
- `routes/`: định tuyến web và API.
- `middleware/`: xác thực, phân quyền, kiểm tra dữ liệu.
- `views/`: giao diện EJS.
- `public/`: CSS, JavaScript.
- `seed.js`: dữ liệu minh họa.

## 6. REST API
API nghiệp vụ yêu cầu header `Authorization: Bearer <token>` lấy từ `/api/auth/login`.

| Method | Endpoint | Chức năng |
|---|---|---|
| POST | `/api/auth/register` | Tạo tài khoản |
| POST | `/api/auth/login` | Đăng nhập, nhận JWT |
| GET | `/api/auth/me` | Thông tin tài khoản |
| GET | `/api/dashboard` | Thống kê tổng quan |
| GET | `/api/orders` | Danh sách, tìm kiếm, lọc |
| POST | `/api/orders` | Tạo lệnh |
| GET | `/api/orders/:id` | Chi tiết lệnh |
| PUT | `/api/orders/:id` | Cập nhật lệnh |
| DELETE | `/api/orders/:id` | Xóa lệnh |
| GET | `/api/work-centers` | Danh sách tổ máy, lọc |
| POST | `/api/work-centers` | Tạo tổ máy |
| GET | `/api/work-centers/:id` | Chi tiết tổ máy |
| PUT | `/api/work-centers/:id` | Cập nhật tổ máy |
| DELETE | `/api/work-centers/:id` | Xóa tổ máy |
| GET | `/api/operations` | Danh sách công đoạn, lọc |
| POST | `/api/operations` | Tạo công đoạn |
| GET | `/api/operations/:id` | Chi tiết công đoạn |
| PUT | `/api/operations/:id` | Cập nhật công đoạn |
| DELETE | `/api/operations/:id` | Xóa công đoạn |
| GET | `/api/production-logs` | Danh sách báo cáo, lọc |
| POST | `/api/production-logs` | Ghi nhận sản lượng |
| DELETE | `/api/production-logs/:id` | Xóa báo cáo |

## 7. Kiểm thử nhanh bằng Postman
1. `POST /api/auth/login` với JSON:
   ```json
   {"email":"admin@factory.local","password":"123456"}
   ```
2. Sao chép `token`, chọn Bearer Token trong Authorization.
3. Gọi `GET /api/dashboard`.
4. Gọi `GET /api/orders`.
5. Tạo lệnh bằng `POST /api/orders`:
   ```json
   {
     "orderCode":"LSX-TEST-001",
     "productName":"Chi tiết thử nghiệm",
     "productCode":"CT-TEST",
     "quantity":100,
     "plannedStart":"2026-12-26",
     "plannedEnd":"2026-12-30",
     "priority":"normal",
     "status":"planned"
   }
   ```

## 8. Triển khai
Có thể triển khai backend lên Render/Railway và MongoDB Atlas. Thiết lập biến môi trường `MONGODB_URI`, `JWT_SECRET`, `SESSION_SECRET`, `PORT`. Bật HTTPS trên hosting. Không commit file `.env`.

## Factory Plan Mobile (Android)
Mã nguồn ứng dụng Expo nằm trong thư mục `mobile/`. Xem `mobile/README.md` để cài đặt và build APK. Website và Android dùng chung REST API, JWT và MongoDB. Android không kết nối trực tiếp MongoDB.

## Nghiệp vụ công nhân
- Nhận lệnh sản xuất đang được phân công.
- Bắt đầu / tạm dừng / tiếp tục lệnh.
- Báo sản lượng đạt và lỗi theo ca.
- Ghi lý do dừng và mô tả sự cố.
- Bàn giao ca, người nhận, số liệu, công việc còn lại và vấn đề tồn đọng.
- Xem lịch sử báo cáo cá nhân.
- Chụp ảnh minh chứng bằng camera thiết bị (bản hiện tại lưu tham chiếu cục bộ trên màn hình; chưa tải ảnh lên máy chủ).

## Các trang giới thiệu riêng
Trang chủ `/`; giải pháp `/solutions`; điều độ `/production-planning`; công đoạn `/processes`; máy móc `/machines`; kho `/warehouse`; chất lượng `/quality`; báo cáo `/reports-info`; ứng dụng `/download`. Các trang có URL riêng, không dùng anchor cuộn trong cùng landing page.

## Tài khoản seed
- Quản trị: `admin@factory.local` / `123456`
- Điều độ: `planner@factory.local` / `123456`
- Công nhân: `operator@factory.local` / `123456`

Đổi mật khẩu demo và JWT_SECRET / SESSION_SECRET trước khi triển khai thật.

## 8. Đăng ký tài khoản
- Website: mở `/register` hoặc chọn **Đăng ký** ở trang giới thiệu / trang đăng nhập.
- Android: tại màn hình đăng nhập chọn **Chưa có tài khoản? Đăng ký**.
- Các trường bắt buộc: họ tên, email, mật khẩu tối thiểu 6 ký tự và xác nhận mật khẩu.
- Tài khoản mới luôn được gán vai trò `operator`; biểu mẫu đăng ký không cho tự chọn quyền quản trị.
- Cùng một tài khoản có thể đăng nhập trên website và Android vì cả hai cùng dùng MongoDB.

## 9. Tải ứng dụng Android
- Website: `/download` hiển thị nút tải trực tiếp khi tồn tại `public/downloads/FactoryPlan.apk`.
- Android: màn hình chính có nút **Tải Factory Plan về điện thoại**, mở cùng đường dẫn tải trên máy chủ.
- Để phát hành APK, xem `mobile/README.md`, build bằng EAS rồi chép APK vào `public/downloads/FactoryPlan.apk`.
- Mã nguồn bàn giao không kèm APK đã build; nút tải sẽ chỉ hiện liên kết tải trực tiếp trên website sau khi APK thật được đặt vào đúng vị trí.

## Triển khai miễn phí tối đa (Render + MongoDB Atlas)

Repo đã có `render.yaml` để tạo Web Service trên Render. Gói miễn phí có thể ngủ khi không có truy cập; lần mở đầu sau thời gian ngủ có thể mất thêm thời gian. Không cam kết uptime 24/7 ở gói miễn phí.

1. Tạo MongoDB Atlas cluster miễn phí (M0), tạo database user và cấu hình Network Access. Chỉ cho phép IP cần thiết nếu có thể; không đưa mật khẩu vào source code.
2. Đưa thư mục dự án lên GitHub repository riêng tư hoặc công khai tùy bạn. Không commit `.env`, mật khẩu, token hay dữ liệu khách hàng.
3. Trên Render, chọn New → Blueprint, kết nối repository có `render.yaml` và tạo service `factory-plan`.
4. Điền `MONGODB_URI` trong Environment của Render bằng connection string Atlas. `SESSION_SECRET` và `JWT_SECRET` được Render tạo tự động theo Blueprint.
5. Sau deploy, kiểm tra `https://<ten-service>.onrender.com/health` và trang chủ. Khi Render cấp subdomain, dùng URL HTTPS đó làm địa chỉ API trong ứng dụng Android.
6. Build APK bằng Expo EAS (`cd mobile`, `eas login`, `eas build -p android --profile preview`). Sau khi build thành công, tải APK và đặt tên `FactoryPlan.apk` trong `public/downloads/` rồi commit/push lại để trang `/download` có file tải.

Lưu ý: MongoDB Atlas và Render free có hạn mức/chính sách thay đổi theo thời điểm. Kiểm tra giá và giới hạn trên trang chính thức trước khi triển khai. `render.yaml` không tự tạo Atlas cluster và không tự tải APK lên.
