// Kết nối Firebase. Cấu hình lấy từ biến môi trường VITE_FIREBASE_* (xem .env.example).
// Các giá trị này là thông tin công khai của ứng dụng web, không phải mật khẩu:
// quyền ghi được bảo vệ bằng luật bảo mật trong firestore.rules và storage.rules.
const env = import.meta.env;
export const firebaseConfig = {
  apiKey: env.VITE_FIREBASE_API_KEY as string | undefined,
  authDomain: env.VITE_FIREBASE_AUTH_DOMAIN as string | undefined,
  projectId: env.VITE_FIREBASE_PROJECT_ID as string | undefined,
  storageBucket: env.VITE_FIREBASE_STORAGE_BUCKET as string | undefined,
  messagingSenderId: env.VITE_FIREBASE_MESSAGING_SENDER_ID as string | undefined,
  appId: env.VITE_FIREBASE_APP_ID as string | undefined,
};

export const firebaseEnabled = Boolean(firebaseConfig.apiKey && firebaseConfig.projectId);

// Firestore: một tài liệu duy nhất chứa toàn bộ phần nội dung đã sửa.
export const CONTENT_DOC = ['site', 'content'] as const;
export const HISTORY_COLLECTION = ['site', 'content', 'history'] as const;

// Chỉ dùng khi lập trình/kiểm thử trên máy: kết nối tới Firebase Emulator thay vì Firebase thật.
export const useEmulators = import.meta.env.DEV && import.meta.env.VITE_FIREBASE_EMULATORS === 'true';
