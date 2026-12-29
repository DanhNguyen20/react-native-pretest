# Kết nối Factory Plan với MongoDB Atlas (M0 Free)

## 1. Cài đặt thư viện

Mở terminal tại thư mục `FactoryPlan` (nơi có `package.json`) và chạy:

```bash
npm install
```

Dự án đã khai báo `mongoose` trong `dependencies`, vì vậy không cần chạy riêng `npm install mongodb` hay cài lại `mongoose`.

## 2. Tạo file môi trường

Sao chép `.env.example` thành `.env` trong cùng thư mục với `server.js`.

Trong MongoDB Atlas:
1. Mở cluster đang ở trạng thái ACTIVE và chọn **Connect**.
2. Chọn **Drivers** và **Node.js**.
3. Sao chép URI Atlas và thay phần mẫu trong `MONGODB_URI` ở file `.env`.
4. Thay username/password bằng Database User đã tạo. Nếu mật khẩu có ký tự đặc biệt, URL-encode ký tự đó.
5. Trong Atlas, vào **Network Access** và cho phép IP máy đang chạy ứng dụng. Chỉ dùng `0.0.0.0/0` nếu hiểu rằng nó cho phép kết nối từ mọi địa chỉ; luôn dùng mật khẩu mạnh.
6. Tự đặt `SESSION_SECRET` và `JWT_SECRET` dài, ngẫu nhiên và khác nhau.

Không đưa file `.env` lên GitHub, không gửi URI có mật khẩu cho người khác. `.env` đã được thêm vào `.gitignore`.

## 3. Chạy thử trên máy

```bash
npm install
npm start
```

Mở `http://localhost:3000/health`. Nếu kết nối thành công, JSON trả về sẽ có `"database":"connected"`.

## 4. Khi triển khai hosting

Thêm các biến môi trường `MONGODB_URI`, `SESSION_SECRET`, `JWT_SECRET` và `NODE_ENV=production` trong phần Environment của dịch vụ hosting. Không tải file `.env` lên hosting. Lệnh chạy là `npm start`.

Lưu ý: gói miễn phí và điều kiện của hosting có thể thay đổi; kiểm tra giá và giới hạn trước khi xác nhận triển khai.
