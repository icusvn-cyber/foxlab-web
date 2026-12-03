# Hướng dẫn sửa chữ và ảnh trên foxlab.vn

## Cách sửa (dành cho chủ web)
1. Mở **https://foxlab.vn/?admin** (nên lưu dấu trang).
2. Bấm **Đăng nhập & bắt đầu sửa**, chọn tài khoản Google được cấp quyền.
3. Chữ nào sửa được sẽ có **viền cam nét đứt**: bấm vào và gõ như soạn văn bản. Bấm `Esc` để huỷ ô đang sửa.
4. Rê chuột lên ảnh sẽ thấy **📷 Bấm để đổi ảnh**: bấm rồi chọn ảnh mới. Ảnh tự được thu nhỏ (tối đa 1600px, WebP) cho web tải nhanh.
5. Bấm **Lưu**. Khách truy cập thấy bản mới ngay (tải lại trang).
6. Xong thì bấm **Thoát**.

Mỗi lần Lưu, một bản sao được cất vào lịch sử (Firestore `site/content/history`) để khôi phục nếu sửa nhầm.

## Lưu ý
- Chỉ email trong danh sách mới sửa được. Muốn thêm người: sửa danh sách email trong `firestore.rules`, `storage.rules` và `src/cms/ContentContext.tsx` (`ADMIN_EMAILS`), rồi cập nhật luật trên Firebase Console.
- Nội dung gốc nằm trong `src/content/*.json`. Bản sửa trên web được lưu trên Firebase và được ưu tiên hiển thị.
- **Không** xuất code từ Google AI Studio đè lên GitHub nữa, vì sẽ mất các thay đổi về cấu trúc này.
- Bản hiện tại sửa được chữ và ảnh có sẵn; chưa thêm/xoá được mục (ví dụ thêm 1 hoá chất mới).

## Cài đặt Firebase (làm 1 lần)
1. Tạo project trên https://console.firebase.google.com.
2. Authentication → bật **Google**; Settings → Authorized domains → thêm `foxlab.vn`.
3. Firestore Database → tạo database (asia-southeast1, Production) → tab **Rules** → dán nội dung `firestore.rules` → Publish.
4. Storage → (cần gói Blaze, đặt Budget alert) → tab **Rules** → dán nội dung `storage.rules` → Publish.
5. Project settings → Your apps → Web → lấy `firebaseConfig`, điền vào file `.env.production` (xem `.env.example`).

## Kiểm thử trên máy (cho lập trình viên)
Chạy Firebase Emulator (`firebase emulators:start --project demo-foxlab --only auth,firestore,storage`)
và đặt `VITE_FIREBASE_EMULATORS=true` cùng cấu hình giả trong `.env.development.local`.
