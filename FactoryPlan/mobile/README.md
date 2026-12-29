# Factory Plan Mobile (Android)

Ứng dụng React Native / Expo dùng chung REST API và MongoDB với website Factory Plan.

## Chạy ứng dụng

```bash
cd mobile
npm install
npx expo start
```

- Android Emulator: địa chỉ API mặc định là `http://10.0.2.2:3000`.
- Điện thoại thật: mở màn hình đăng nhập, nhập URL HTTPS của backend đã triển khai (ví dụ `https://<ten-service>.onrender.com`). Khi chạy thử trong cùng mạng LAN, có thể nhập IP máy tính chạy backend.
- Website và Android dùng chung tài khoản. Người đăng ký mới mặc định có quyền `operator`.

## Build APK

1. Cài EAS CLI: `npm install -g eas-cli`.
2. Đăng nhập Expo: `eas login`.
3. Kiểm tra backend có thể truy cập từ Internet bằng HTTPS trước khi phát hành ứng dụng.
4. Chạy `eas build -p android --profile preview`.
5. Tải APK do EAS cung cấp sau khi build thành công.
6. Đổi tên file thành `FactoryPlan.apk` và chép vào `../public/downloads/FactoryPlan.apk`.
7. Khởi động lại backend nếu cần. Website `/download` và nút tải trong màn hình chính Android sẽ dùng cùng URL `/downloads/FactoryPlan.apk`.

**Lưu ý:** ZIP mã nguồn không chứa APK đã biên dịch. Không thể tạo APK phát hành đúng cấu hình nếu chưa có môi trường build và URL backend thực tế. Không đặt file giả vào thư mục downloads.
