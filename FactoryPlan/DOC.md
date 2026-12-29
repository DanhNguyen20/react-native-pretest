# DOC.md – Phân tích và thiết kế Factory Plan

## 1. Bài toán thực tế
Factory Plan hỗ trợ nhà máy cơ khí điều độ sản xuất: quản lý lệnh sản xuất, công đoạn, năng lực tổ máy, kế hoạch và sản lượng. Trên điện thoại, công nhân nhận lệnh được giao, cập nhật sản lượng, ghi nhận lý do dừng và bàn giao ca. Mục tiêu là thay thế các cập nhật rời rạc bằng dữ liệu tập trung và có lịch sử.

## 2. Vai trò người dùng
- **Admin:** quản trị tài khoản, dữ liệu và cấu hình; quyền cao nhất.
- **Planner:** tạo/cập nhật lệnh, điều độ công đoạn, phân bổ nguồn lực, xem báo cáo.
- **Supervisor:** theo dõi vận hành, xử lý tình trạng công đoạn, xem báo cáo.
- **Operator:** xem lệnh được giao; bắt đầu/tạm dừng/tiếp tục; báo số lượng; ghi dừng; bàn giao ca; xem lịch sử của mình.

## 3. Luồng nghiệp vụ
1. Planner tạo lệnh sản xuất và xác định sản phẩm, số lượng, thời gian, mức ưu tiên.
2. Planner phân công lệnh cho công nhân và bố trí công đoạn/tổ máy.
3. Công nhân đăng nhập Android, tải danh sách lệnh khả dụng.
4. Công nhân bắt đầu thực hiện; báo số lượng đạt/lỗi theo ca.
5. Nếu phát sinh dừng, công nhân ghi nguyên nhân và ghi chú; trạng thái lệnh chuyển tạm dừng.
6. Khi hết ca, công nhân bàn giao số liệu, việc còn lại, sự cố và người nhận ca.
7. Planner/Supervisor xem tiến độ, sản lượng, tổ máy và báo cáo trên Website.

## 4. Phân chia nền tảng
### Website
Trang giới thiệu nhiều trang riêng; đăng nhập; dashboard; lệnh sản xuất; công đoạn; tổ máy/năng lực; sản lượng; báo cáo. Các trang marketing trước đăng nhập chỉ giới thiệu chức năng, không thay thế màn hình vận hành nội bộ.
### Android
Đăng nhập; danh sách lệnh; báo sản lượng; ghi nhận dừng; bàn giao ca; lịch sử báo cáo. Camera hỗ trợ chụp ảnh minh chứng tại xưởng. Giao diện thao tác lớn, ưu tiên điện thoại.

## 5. Kiến trúc
`Website (EJS) / Android (Expo React Native) → Express REST API → MongoDB`

Ứng dụng Android không kết nối trực tiếp MongoDB. Xác thực mobile dùng JWT Bearer; mật khẩu băm bằng bcryptjs. Website dùng session. API kiểm tra token, vai trò và dữ liệu đầu vào.

## 6. Collections
- `users`: fullName, email, password hash, role, isActive.
- `productionorders`: orderCode, productName, productCode, quantity, plannedStart/End, priority, status, createdBy, assignedTo.
- `operations`: order, workCenter, stepNumber, name, planned/completedQuantity, plannedStart/End, status.
- `workcenters`: centerCode, name, teamName, machineName, capacityPerShift, shiftsPerDay, efficiency, status, location.
- `productionlogs`: order, operation, workCenter, reportedBy, goodQuantity, defectQuantity, shift, note, reportDate.
- `stopevents`: order, workCenter, reportedBy, reason, startedAt, endedAt, durationMinutes, note, status.
- `shifthandovers`: order, fromUser, toUser, shift, goodQuantity, defectQuantity, pendingWork, issues, notes.

## 7. API Contract
Tất cả API nghiệp vụ yêu cầu `Authorization: Bearer <token>` trừ đăng nhập/đăng ký.

| Method | Endpoint | Vai trò | Chức năng |
|---|---|---|---|
| POST | `/api/auth/login` | Public | Đăng nhập, nhận JWT |
| POST | `/api/auth/register` | Public | Tạo tài khoản operator |
| GET | `/api/auth/me` | Đã đăng nhập | Hồ sơ hiện tại |
| GET | `/api/dashboard` | Đã đăng nhập | Thống kê tổng quan |
| GET/POST | `/api/orders` | Planner/Admin (POST) | Danh sách / tạo lệnh |
| GET/PUT/DELETE | `/api/orders/:id` | Đã đăng nhập; quyền ghi theo role | Chi tiết / sửa / xóa lệnh |
| PATCH | `/api/orders/:id/assign` | Planner/Supervisor/Admin | Phân công lệnh cho công nhân operator |
| GET/POST | `/api/work-centers` | Planner/Admin (POST) | Danh sách / tạo tổ máy |
| GET/PUT/DELETE | `/api/work-centers/:id` | Đã đăng nhập; quyền ghi theo role | Chi tiết / sửa / xóa tổ máy |
| GET/POST | `/api/operations` | Supervisor/Planner/Admin (POST) | Danh sách / tạo công đoạn |
| GET/PUT/DELETE | `/api/operations/:id` | Đã đăng nhập; quyền ghi theo role | Chi tiết / sửa / xóa công đoạn |
| GET/POST | `/api/production-logs` | Đã đăng nhập | Danh sách / ghi nhận sản lượng |
| DELETE | `/api/production-logs/:id` | Admin/Supervisor | Xóa báo cáo |
| GET | `/api/shopfloor/orders` | Operator | Lệnh khả dụng được giao |
| PATCH | `/api/shopfloor/orders/:id/status` | Operator | Bắt đầu / tạm dừng / hoàn thành |
| POST | `/api/shopfloor/reports` | Operator | Gửi sản lượng đạt/lỗi |
| POST | `/api/shopfloor/stops` | Operator | Ghi lý do dừng |
| POST | `/api/shopfloor/handovers` | Operator | Bàn giao ca |
| GET | `/api/shopfloor/history` | Operator | Lịch sử báo cáo cá nhân |

Các endpoint được tính theo từng cặp method + path; số lượng vượt mức tối thiểu 15 API theo yêu cầu dự án.

### Request mẫu báo sản lượng
```json
{"orderId":"<mongo-id>","goodQuantity":120,"defectQuantity":3,"shift":"shift_1","note":"Ca sáng"}
```
### Request mẫu ghi dừng
```json
{"orderId":"<mongo-id>","reason":"Máy CNC báo lỗi trục","note":"Đã báo tổ trưởng"}
```
### Request mẫu bàn giao
```json
{"orderId":"<mongo-id>","toUser":"Nguyễn Văn A","shift":"shift_1","goodQuantity":120,"defectQuantity":3,"pendingWork":"Còn 80 chi tiết","issues":"Chờ thay dao","notes":"Đã vệ sinh khu vực"}
```

## 8. Mã trạng thái HTTP
- `200`: truy vấn/cập nhật thành công.
- `201`: tạo mới thành công.
- `400`: dữ liệu đầu vào hoặc ID không hợp lệ.
- `401`: thiếu/sai token hoặc thông tin đăng nhập.
- `403`: không đủ quyền.
- `404`: không tìm thấy tài nguyên.
- `409`: dữ liệu trùng (ví dụ email/mã lệnh).
- `500`: lỗi máy chủ.

## 9. Kế hoạch kiểm thử
1. Đăng nhập cùng tài khoản trên website và Android.
2. Planner tạo lệnh, gán operator; operator tải lệnh trên Android.
3. Operator cập nhật trạng thái và báo sản lượng; website tải lại phải thấy số liệu mới.
4. Operator ghi nhận dừng; kiểm tra lệnh chuyển trạng thái tạm dừng.
5. Operator bàn giao ca; kiểm tra dữ liệu lưu trong MongoDB.
6. Operator chỉ xem lịch sử của mình; thử token thiếu/sai và ID không tồn tại.
7. Tắt mạng trên Android; ứng dụng phải báo lỗi, không bị thoát.
8. Kiểm thử các API bằng Postman Collection `postman/FactoryPlan.postman_collection.json`.

## 10. Checklist nghiệm thu
- [ ] MongoDB và backend hoạt động.
- [ ] Website và Android dùng chung backend/database.
- [ ] Đăng nhập và phân quyền hoạt động.
- [ ] Tối thiểu 3 collection nghiệp vụ (hiện có nhiều hơn 3).
- [ ] Tối thiểu 15 API (API Contract ở trên).
- [ ] Website có dashboard và các trang quản lý responsive.
- [ ] Android có ít nhất 5 màn hình và điều hướng.
- [ ] Có CRUD qua API, xử lý loading/rỗng/lỗi.
- [ ] Có tính năng thiết bị camera.
- [ ] Postman, README, APK và URL HTTPS được bổ sung sau triển khai.

**Lưu ý phát hành:** APK và URL HTTPS chưa thể coi là hoàn tất trong mã nguồn cục bộ. Cần cấu hình dịch vụ hosting/MongoDB, cập nhật URL API, đăng nhập EAS và build APK thật. Tài khoản demo phải đổi mật khẩu trước khi đưa vào môi trường thật.

## Bổ sung: đăng ký tài khoản và tải Android

### Đăng ký tài khoản
- Website cung cấp trang `GET /register` và xử lý `POST /register`.
- API mobile dùng `POST /api/auth/register`.
- Hệ thống kiểm tra họ tên, email, độ dài mật khẩu và email đã tồn tại; mật khẩu được băm bằng bcrypt.
- Vai trò mặc định của tài khoản mới là `operator`, không nhận role do người dùng gửi lên.
- Website và Android dùng chung collection User trong MongoDB.

### Tải ứng dụng
- Website cung cấp trang `/download`.
- Nếu có file `public/downloads/FactoryPlan.apk`, trang sẽ hiển thị nút tải trực tiếp.
- Ứng dụng Android có nút mở liên kết `/downloads/FactoryPlan.apk` từ máy chủ đang cấu hình.
- Build APK theo hướng dẫn `mobile/README.md`; sau khi build, đặt APK thật vào `public/downloads/FactoryPlan.apk`.
