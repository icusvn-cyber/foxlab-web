// Các chức năng chỉ dùng khi chủ web vào chế độ sửa (tải riêng, khách thường không phải tải).
import { getAuth, GoogleAuthProvider, signInWithPopup, signInWithCredential, signOut, onAuthStateChanged, connectAuthEmulator, type Auth, type User } from 'firebase/auth';
import { doc, getDoc, setDoc, collection, addDoc, serverTimestamp } from 'firebase/firestore/lite';
import { getStorage, ref, uploadBytes, getDownloadURL, connectStorageEmulator, type FirebaseStorage } from 'firebase/storage';
import { getApp, CONTENT_DOC, HISTORY_COLLECTION } from './firebase';
import { firestore } from './remote';
import { useEmulators } from './config';

let _auth: Auth | undefined;
let _storage: FirebaseStorage | undefined;
export const auth = (): Auth => {
  if (!_auth) {
    _auth = getAuth(getApp());
    if (useEmulators) connectAuthEmulator(_auth, 'http://127.0.0.1:9099', { disableWarnings: true });
  }
  return _auth;
};
const storage = (): FirebaseStorage => {
  if (!_storage) {
    _storage = getStorage(getApp());
    if (useEmulators) connectStorageEmulator(_storage, '127.0.0.1', 9199);
  }
  return _storage;
};

export function watchUser(cb: (u: User | null) => void) {
  return onAuthStateChanged(auth(), cb);
}

export async function signInWithGoogle() {
  if (useEmulators) {
    // Chỉ khi kiểm thử trên máy với Firebase Emulator: đăng nhập giả bằng email nhập tay.
    const email = window.prompt('Email Google (emulator)') ?? '';
    const cred = GoogleAuthProvider.credential(JSON.stringify({ sub: email, email, email_verified: true }));
    return signInWithCredential(auth(), cred);
  }
  const provider = new GoogleAuthProvider();
  provider.setCustomParameters({ prompt: 'select_account' });
  return signInWithPopup(auth(), provider);
}

export const logout = () => signOut(auth());

// Lưu bản sửa: ghi đè tài liệu chính và lưu thêm một bản vào lịch sử để có thể khôi phục.
export async function publish(data: unknown, email: string) {
  const db = firestore();
  const payload = { data, updatedAt: serverTimestamp(), updatedBy: email };
  await setDoc(doc(db, ...CONTENT_DOC), payload);
  await addDoc(collection(db, ...HISTORY_COLLECTION), payload);
}

// Thu nhỏ ảnh trong trình duyệt (tối đa 1600px, WebP) rồi tải lên Firebase Storage.
export async function uploadImage(file: File): Promise<string> {
  const blob = await shrinkImage(file, 1600, 0.82);
  const ext = blob.type === 'image/webp' ? 'webp' : 'jpg';
  const base = file.name.replace(/\.[^.]+$/, '').normalize('NFD').replace(/[̀-ͯ]/g, '')
    .replace(/[^a-zA-Z0-9]+/g, '-').replace(/^-|-$/g, '').toLowerCase().slice(0, 40) || 'anh';
  const r = ref(storage(), `uploads/${Date.now()}-${base}.${ext}`);
  await uploadBytes(r, blob, { contentType: blob.type, cacheControl: 'public, max-age=31536000, immutable' });
  return getDownloadURL(r);
}

async function shrinkImage(file: File, max: number, quality: number): Promise<Blob> {
  if (!file.type.startsWith('image/') || file.type === 'image/svg+xml' || file.type === 'image/gif') return file;
  const bmp = await createImageBitmap(file);
  const scale = Math.min(1, max / Math.max(bmp.width, bmp.height));
  const canvas = document.createElement('canvas');
  canvas.width = Math.round(bmp.width * scale);
  canvas.height = Math.round(bmp.height * scale);
  canvas.getContext('2d')!.drawImage(bmp, 0, 0, canvas.width, canvas.height);
  const out = await new Promise<Blob | null>((res) => canvas.toBlob(res, 'image/webp', quality));
  return out && out.size < file.size ? out : file;
}

// Danh sách email nhân viên được phép sửa (chỉ chủ web được ghi, xem firestore.rules).
const EDITORS_DOC = ['config', 'editors'] as const;

export async function loadEditors(): Promise<string[]> {
  const snap = await getDoc(doc(firestore(), ...EDITORS_DOC));
  return snap.exists() ? ((snap.data().emails as string[]) ?? []) : [];
}

export async function saveEditors(emails: string[]) {
  await setDoc(doc(firestore(), ...EDITORS_DOC), { emails, updatedAt: serverTimestamp() });
}
