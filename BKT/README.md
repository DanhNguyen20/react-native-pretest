# Ghi nhớ nhanh (React Native - Expo)

Đây là ứng dụng nhỏ giúp ghi chú nhanh một dòng nội dung, được viết bằng React Native và chạy trực tiếp trên Expo Snack.

## Ứng dụng làm được gì?

- **Nhập nội dung:** Gõ văn bản vào ô nhập liệu có sẵn trên màn hình.
- **Lưu ghi chú:** Khi bấm nút **Lưu**, ứng dụng tự cắt bỏ các dấu cách dư ở đầu và cuối chữ trước khi hiển thị. Trường hợp chưa nhập gì hoặc chỉ gõ toàn dấu cách thì kết quả cũ vẫn được giữ nguyên, không bị ghi đè.
- **Xóa và làm mới:** Bấm nút **Xóa** sẽ làm trống ô nhập và trả phần hiển thị về chữ mặc định `"Chưa lưu nội dung"`.

## Thành phần sử dụng

- Môi trường: Expo Snack (`App.js`), không cài thêm thư viện bên ngoài.
- Dùng `useState` để giữ 2 giá trị chính là nội dung đang gõ (`text`) và nội dung hiển thị (`result`).
- Các thẻ giao diện cơ bản: `View`, `Text`, `TextInput`, `Button`.

## Cách chạy thử

1. Truy cập [snack.expo.dev](https://snack.expo.dev).
2. Dán toàn bộ code vào file `App.js`.
3. Chạy trực tiếp ở tab **Web** bên phải màn hình, hoặc mở app **Expo Go** trên điện thoại để quét mã QR và dùng thử.
