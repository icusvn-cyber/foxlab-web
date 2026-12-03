import React, { useEffect, useRef, useState } from 'react';
import { useCms } from './ContentContext';
import { firebaseEnabled } from './config';

/**
 * Thanh quản trị: chỉ hiện khi mở foxlab.vn/?admin.
 * Ở chế độ sửa: bấm vào chữ để sửa, bấm vào ảnh để đổi ảnh, rồi bấm "Lưu".
 */
export const AdminBar: React.FC = () => {
  const cms = useCms();
  const fileRef = useRef<HTMLInputElement>(null);
  const pendingPath = useRef<string | null>(null);
  const [hoverBox, setHoverBox] = useState<DOMRect | null>(null);
  const [showEditors, setShowEditors] = useState(false);

  const imgAt = (x: number, y: number) =>
    document.elementsFromPoint(x, y).find((el) => el instanceof HTMLImageElement && el.dataset.cmsImg) as
      | HTMLImageElement
      | undefined;

  // Khi rê chuột lên ảnh có thể đổi: vẽ khung và chữ "Bấm để đổi ảnh" (kể cả khi ảnh bị lớp phủ che).
  useEffect(() => {
    if (!cms.editing) return setHoverBox(null);
    const onMove = (e: MouseEvent) => {
      const t = e.target as HTMLElement;
      if (t.closest('[data-cms-bar]') || t.closest('[data-cms]')) return setHoverBox(null);
      const img = imgAt(e.clientX, e.clientY);
      setHoverBox(img ? img.getBoundingClientRect() : null);
    };
    const clear = () => setHoverBox(null);
    document.addEventListener('mousemove', onMove);
    window.addEventListener('scroll', clear, true);
    return () => {
      document.removeEventListener('mousemove', onMove);
      window.removeEventListener('scroll', clear, true);
    };
  }, [cms.editing]);

  // Ở chế độ sửa: chặn nút/link khi bấm vào chữ đang sửa, và bấm vào ảnh để đổi ảnh.
  useEffect(() => {
    if (!cms.editing) return;
    const onClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (target.closest('[data-cms-bar]')) return;
      if (target.closest('[data-cms]')) {
        e.preventDefault();
        e.stopPropagation();
        return;
      }
      const img = imgAt(e.clientX, e.clientY);
      if (img) {
        e.preventDefault();
        e.stopPropagation();
        pendingPath.current = img.dataset.cmsImg!;
        fileRef.current?.click();
      }
    };
    document.addEventListener('click', onClick, true);
    return () => document.removeEventListener('click', onClick, true);
  }, [cms.editing]);

  if (!cms.adminRequested && !cms.editing) return null;

  const box = 'fixed z-[100] left-1/2 -translate-x-1/2 bottom-4 w-[calc(100%-2rem)] max-w-3xl rounded-2xl border border-[#FF5E14]/50 bg-[#111318]/95 backdrop-blur shadow-2xl text-sm text-zinc-200';
  const btn = 'px-4 py-2 rounded-lg font-semibold transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed';

  if (!firebaseEnabled) {
    return (
      <div data-cms-bar className={box + ' p-4'}>
        Chế độ sửa chưa hoạt động: chưa cấu hình Firebase cho trang này.
      </div>
    );
  }

  if (!cms.editing) {
    return (
      <div data-cms-bar className={box + ' p-4 flex flex-col sm:flex-row items-center justify-between gap-3'}>
        <div>
          <div className="font-bold text-white">Quản trị nội dung Fox Lab</div>
          {cms.error ? <div className="text-red-400 text-xs mt-1">{cms.error}</div> : <div className="text-xs text-zinc-400">Đăng nhập bằng tài khoản Google được cấp quyền để sửa chữ và ảnh.</div>}
        </div>
        <button className={btn + ' bg-[#FF5E14] hover:bg-[#e04f0c] text-white'} onClick={cms.startEditing}>
          Đăng nhập & bắt đầu sửa
        </button>
      </div>
    );
  }

  const statusText =
    cms.status === 'saving' ? 'Đang lưu…' :
    cms.status === 'saved' && !cms.dirty ? 'Đã lưu. Khách truy cập đã thấy bản mới.' :
    cms.dirty ? 'Có thay đổi chưa lưu' : 'Chưa có thay đổi';

  return (
    <>
    {hoverBox && (
      <div
        aria-hidden="true"
        className="fixed z-[90] pointer-events-none rounded-lg border-[3px] border-dashed border-[#FF5E14] bg-[#FF5E14]/10 flex items-start justify-end p-2"
        style={{ left: hoverBox.left, top: hoverBox.top, width: hoverBox.width, height: hoverBox.height }}
      >
        <span className="px-2.5 py-1 rounded-md bg-[#FF5E14] text-white text-xs font-semibold shadow">📷 Bấm để đổi ảnh</span>
      </div>
    )}
    <div data-cms-bar className={box + ' p-3'}>
      {showEditors && cms.isOwner && <EditorsPanel onClose={() => setShowEditors(false)} />}
      <input
        ref={fileRef}
        type="file"
        accept="image/*"
        hidden
        onChange={(e) => {
          const f = e.target.files?.[0];
          if (f && pendingPath.current) cms.uploadImageFor(pendingPath.current, f);
          e.target.value = '';
        }}
      />
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="min-w-0">
          <div className="font-bold text-white">Đang sửa nội dung · <span className="font-normal text-zinc-400">{cms.user?.email}</span></div>
          <div className="text-xs text-zinc-400">Bấm vào chữ có viền cam để sửa · Bấm vào ảnh để đổi ảnh · Esc để huỷ ô đang sửa</div>
          <div className={'text-xs mt-1 ' + (cms.error ? 'text-red-400' : cms.dirty ? 'text-amber-300' : 'text-emerald-400')}>
            {cms.error ?? statusText}
          </div>
        </div>
        <div className="flex gap-2 shrink-0">
          <button className={btn + ' bg-[#FF5E14] hover:bg-[#e04f0c] text-white'} disabled={!cms.dirty || cms.status === 'saving'} onClick={cms.save}>
            Lưu
          </button>
          <button className={btn + ' bg-white/10 hover:bg-white/20'} disabled={!cms.dirty || cms.status === 'saving'} onClick={cms.discard}>
            Huỷ thay đổi
          </button>
          {cms.isOwner && (
            <button className={btn + ' bg-white/10 hover:bg-white/20'} onClick={() => setShowEditors((v) => !v)}>
              Người sửa
            </button>
          )}
          <button className={btn + ' bg-white/5 hover:bg-white/10 text-zinc-400'} onClick={cms.exit}>
            Thoát
          </button>
        </div>
      </div>
    </div>
    </>
  );
};

/** Chỉ chủ web thấy: thêm/xoá email nhân viên được phép sửa nội dung. */
const EditorsPanel: React.FC<{ onClose: () => void }> = ({ onClose }) => {
  const cms = useCms();
  const [list, setList] = useState<string[]>(cms.editors);
  const [input, setInput] = useState('');
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const [busy, setBusy] = useState(false);
  const changed = JSON.stringify(list) !== JSON.stringify(cms.editors);

  const add = () => {
    const e = input.trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e)) return setMsg({ ok: false, text: 'Email chưa đúng định dạng.' });
    if (list.includes(e)) return setMsg({ ok: false, text: 'Email này đã có trong danh sách.' });
    setList([...list, e]);
    setInput('');
    setMsg(null);
  };

  const saveList = async () => {
    setBusy(true);
    try {
      await cms.saveEditors(list);
      setMsg({ ok: true, text: 'Đã lưu danh sách người sửa.' });
    } catch (e) {
      setMsg({ ok: false, text: 'Lưu không thành công: ' + (e as Error).message });
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="mb-3 p-3 rounded-xl bg-black/40 border border-white/10">
      <div className="flex items-center justify-between mb-2">
        <div className="font-bold text-white">Người được phép sửa</div>
        <button className="text-xs text-zinc-400 hover:text-white cursor-pointer" onClick={onClose}>Đóng ✕</button>
      </div>
      <div className="text-xs text-zinc-400 mb-2">
        Nhân viên đăng nhập bằng đúng email Google này sẽ sửa được chữ và ảnh, nhưng không thêm/xoá được người khác.
      </div>
      <ul className="space-y-1 mb-2">
        <li className="flex items-center justify-between text-xs px-2 py-1.5 rounded bg-white/5">
          <span>{cms.user?.email} <span className="text-zinc-500">(chủ web)</span></span>
        </li>
        {list.map((e) => (
          <li key={e} className="flex items-center justify-between text-xs px-2 py-1.5 rounded bg-white/5">
            <span>{e}</span>
            <button className="text-red-400 hover:text-red-300 cursor-pointer" onClick={() => setList(list.filter((x) => x !== e))}>
              Xoá
            </button>
          </li>
        ))}
      </ul>
      <div className="flex gap-2">
        <input
          type="email"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && add()}
          placeholder="email-nhan-vien@gmail.com"
          className="flex-1 min-w-0 px-3 py-2 rounded-lg bg-white/5 border border-white/10 text-sm text-white placeholder:text-zinc-500"
        />
        <button className="px-3 py-2 rounded-lg bg-white/10 hover:bg-white/20 text-sm font-semibold cursor-pointer" onClick={add}>Thêm</button>
        <button
          className="px-3 py-2 rounded-lg bg-[#FF5E14] hover:bg-[#e04f0c] text-white text-sm font-semibold cursor-pointer disabled:opacity-50"
          disabled={!changed || busy}
          onClick={saveList}
        >
          {busy ? 'Đang lưu…' : 'Lưu danh sách'}
        </button>
      </div>
      {msg && <div className={'text-xs mt-2 ' + (msg.ok ? 'text-emerald-400' : 'text-red-400')}>{msg.text}</div>}
    </div>
  );
};
