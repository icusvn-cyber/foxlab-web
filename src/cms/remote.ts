// Đọc nội dung đã xuất bản (dùng cho mọi khách truy cập). Dùng bản "lite" của Firestore cho nhẹ.
import { getFirestore, doc, getDoc, connectFirestoreEmulator, type Firestore } from 'firebase/firestore/lite';
import { getApp, CONTENT_DOC } from './firebase';
import { useEmulators } from './config';

let db: Firestore | undefined;
export function firestore(): Firestore {
  if (!db) {
    db = getFirestore(getApp());
    if (useEmulators) connectFirestoreEmulator(db, '127.0.0.1', 8080);
  }
  return db;
}

export async function loadPublished(): Promise<unknown | null> {
  const snap = await getDoc(doc(firestore(), ...CONTENT_DOC));
  return snap.exists() ? (snap.data().data ?? null) : null;
}
