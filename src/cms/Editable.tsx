import React, { useEffect, useRef } from 'react';
import { useCms } from './ContentContext';

type TextProps = {
  /** Đường dẫn tới nội dung, ví dụ "home.hero.title" */
  p: string;
  as?: keyof React.JSX.IntrinsicElements;
  className?: string;
};

/** Chữ có thể sửa trực tiếp khi chủ web bật chế độ sửa. */
export const T: React.FC<TextProps> = ({ p, as = 'span', className }) => {
  const { get, editing, set } = useCms();
  const value = String(get(p) ?? '');
  const ref = useRef<HTMLElement>(null);

  // Đồng bộ chữ khi nội dung đổi từ bên ngoài (ví dụ bấm Huỷ), không đụng khi đang gõ.
  useEffect(() => {
    const el = ref.current;
    if (el && document.activeElement !== el && el.innerText !== value) el.innerText = value;
  }, [value, editing]);

  if (!editing) return React.createElement(as, { className }, value);

  return React.createElement(as, {
    ref,
    className: [className, 'cms-text'].filter(Boolean).join(' '),
    'data-cms': p,
    contentEditable: 'plaintext-only',
    suppressContentEditableWarning: true,
    spellCheck: false,
    onBlur: (e: React.FocusEvent<HTMLElement>) => {
      const next = e.currentTarget.innerText.replace(/ /g, ' ').trim();
      if (next !== value) set(p, next);
    },
    onKeyDown: (e: React.KeyboardEvent<HTMLElement>) => {
      if (e.key === 'Escape') {
        e.currentTarget.innerText = value;
        e.currentTarget.blur();
      }
    },
  });
};

type ImgProps = Omit<React.ImgHTMLAttributes<HTMLImageElement>, 'src'> & { p: string };

/** Ảnh có thể đổi khi chủ web bật chế độ sửa (bấm vào ảnh để chọn ảnh mới). */
export const Img: React.FC<ImgProps> = ({ p, className, ...rest }) => {
  const { get, editing } = useCms();
  return (
    <img
      {...rest}
      src={String(get(p) ?? '')}
      data-cms-img={editing ? p : undefined}
      className={editing ? [className, 'cms-img'].filter(Boolean).join(' ') : className}
    />
  );
};
