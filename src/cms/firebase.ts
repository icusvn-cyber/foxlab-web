import { initializeApp, type FirebaseApp } from 'firebase/app';
import { firebaseConfig, firebaseEnabled } from './config';

export { CONTENT_DOC, HISTORY_COLLECTION } from './config';

let app: FirebaseApp | undefined;
export function getApp(): FirebaseApp {
  if (!firebaseEnabled) throw new Error('Chưa cấu hình Firebase');
  return (app ??= initializeApp(firebaseConfig));
}
