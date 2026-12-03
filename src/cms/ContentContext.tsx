import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import type { User } from 'firebase/auth';
import { DEFAULT_CONTENT, type Content } from '../content';
import { deepMerge, getIn, setIn } from './paths';
import { firebaseEnabled } from './config';

// Email được phép sửa nội dung. Phải khớp với danh sách trong firestore.rules và storage.rules.
export const ADMIN_EMAILS = ['icusvn@gmail.com'];

type Status = 'idle' | 'saving' | 'saved' | 'error';

interface Ctx {
  content: Content;
  get: (path: string) => unknown;
  editing: boolean;
  adminRequested: boolean;
  user: User | null;
  isAdmin: boolean;
  dirty: boolean;
  status: Status;
  error: string | null;
  set: (path: string, value: unknown) => void;
  startEditing: () => Promise<void>;
  save: () => Promise<void>;
  discard: () => void;
  exit: () => Promise<void>;
  uploadImageFor: (path: string, file: File) => Promise<void>;
}

const ContentCtx = createContext<Ctx | null>(null);

const wantsAdmin = () => {
  if (typeof window === 'undefined') return false;
  const p = new URLSearchParams(window.location.search);
  return p.has('admin') || window.location.hash === '#admin';
};

export const ContentProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [published, setPublished] = useState<Content>(DEFAULT_CONTENT);
  const [draft, setDraft] = useState<Content | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [status, setStatus] = useState<Status>('idle');
  const [error, setError] = useState<string | null>(null);
  const [adminRequested] = useState(wantsAdmin);
  const adminMod = useRef<typeof import('./admin') | null>(null);

  // Tải bản đã xuất bản trên Firebase (nếu có) và gộp lên nội dung mặc định.
  useEffect(() => {
    if (!firebaseEnabled) return;
    let alive = true;
    import('./remote')
      .then((m) => m.loadPublished())
      .then((remote) => {
        if (alive && remote) setPublished(deepMerge(DEFAULT_CONTENT, remote));
      })
      .catch((e) => console.warn('[FoxLab] Không tải được nội dung từ Firebase, dùng nội dung mặc định.', e));
    return () => {
      alive = false;
    };
  }, []);

  const loadAdmin = useCallback(async () => (adminMod.current ??= await import('./admin')), []);

  // Chỉ tải phần đăng nhập khi chủ web mở /?admin
  useEffect(() => {
    if (!firebaseEnabled || !adminRequested) return;
    let unsub: (() => void) | undefined;
    loadAdmin().then((m) => (unsub = m.watchUser(setUser)));
    return () => unsub?.();
  }, [adminRequested, loadAdmin]);

  const isAdmin = !!user?.email && ADMIN_EMAILS.includes(user.email.toLowerCase());
  const editing = draft !== null && isAdmin;
  const content = editing ? draft! : published;
  const dirty = editing && draft !== published;

  useEffect(() => {
    if (!dirty) return;
    const h = (e: BeforeUnloadEvent) => e.preventDefault();
    window.addEventListener('beforeunload', h);
    return () => window.removeEventListener('beforeunload', h);
  }, [dirty]);

  const startEditing = useCallback(async () => {
    setError(null);
    try {
      const m = await loadAdmin();
      let u = m.auth().currentUser;
      if (!u) u = (await m.signInWithGoogle()).user;
      if (!u.email || !ADMIN_EMAILS.includes(u.email.toLowerCase())) {
        setError(`Tài khoản ${u.email ?? ''} không có quyền sửa nội dung.`);
        await m.logout();
        return;
      }
      setDraft(published);
    } catch (e) {
      setError('Đăng nhập không thành công: ' + (e as Error).message);
    }
  }, [loadAdmin, published]);

  const set = useCallback((path: string, value: unknown) => {
    setDraft((d) => (d ? setIn(d, path, value) : d));
    setStatus('idle');
  }, []);

  const save = useCallback(async () => {
    if (!draft || !user?.email) return;
    setStatus('saving');
    setError(null);
    try {
      const m = await loadAdmin();
      await m.publish(draft, user.email);
      setPublished(draft);
      setStatus('saved');
    } catch (e) {
      setStatus('error');
      setError('Lưu không thành công: ' + (e as Error).message);
    }
  }, [draft, user, loadAdmin]);

  const discard = useCallback(() => {
    setDraft(published);
    setStatus('idle');
  }, [published]);

  const exit = useCallback(async () => {
    if (dirty && !window.confirm('Có thay đổi chưa lưu. Thoát và bỏ các thay đổi này?')) return;
    setDraft(null);
    setStatus('idle');
    const m = await loadAdmin();
    await m.logout();
  }, [dirty, loadAdmin]);

  const uploadImageFor = useCallback(
    async (path: string, file: File) => {
      setStatus('saving');
      setError(null);
      try {
        const m = await loadAdmin();
        const url = await m.uploadImage(file);
        set(path, url);
      } catch (e) {
        setStatus('error');
        setError('Tải ảnh không thành công: ' + (e as Error).message);
      }
    },
    [loadAdmin, set]
  );

  const value = useMemo<Ctx>(
    () => ({
      content,
      get: (p) => getIn(content, p),
      editing,
      adminRequested,
      user,
      isAdmin,
      dirty,
      status,
      error,
      set,
      startEditing,
      save,
      discard,
      exit,
      uploadImageFor,
    }),
    [content, editing, adminRequested, user, isAdmin, dirty, status, error, set, startEditing, save, discard, exit, uploadImageFor]
  );

  return <ContentCtx.Provider value={value}>{children}</ContentCtx.Provider>;
};

export function useCms(): Ctx {
  const c = useContext(ContentCtx);
  if (!c) throw new Error('useCms phải nằm trong <ContentProvider>');
  return c;
}

export const useContent = () => useCms().content;
