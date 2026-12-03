// Đọc/ghi giá trị theo đường dẫn dạng "home.hero.title" hoặc "home.philosophy.principles.0.title".

export function getIn(obj: unknown, path: string): unknown {
  return path.split('.').reduce<unknown>((o, k) => (o == null ? undefined : (o as Record<string, unknown>)[k]), obj);
}

export function setIn<T>(obj: T, path: string, value: unknown): T {
  const [k, ...rest] = path.split('.');
  const src = (obj ?? {}) as Record<string, unknown>;
  const copy: Record<string, unknown> | unknown[] = Array.isArray(src) ? [...src] : { ...src };
  (copy as Record<string, unknown>)[k] = rest.length ? setIn(src[k], rest.join('.'), value) : value;
  return copy as T;
}

const isObj = (v: unknown): v is Record<string, unknown> => !!v && typeof v === 'object' && !Array.isArray(v);

// Gộp bản sửa (override) lên nội dung mặc định. Mảng được gộp theo vị trí để
// phần tử mới thêm trong code vẫn hiện ra, còn phần tử đã sửa thì lấy bản sửa.
export function deepMerge<T>(base: T, over: unknown): T {
  if (over === undefined || over === null) return base;
  if (Array.isArray(base) && Array.isArray(over)) {
    const len = Math.max(base.length, over.length);
    return Array.from({ length: len }, (_, i) => (i < over.length ? deepMerge(base[i], over[i]) : base[i])) as T;
  }
  if (isObj(base) && isObj(over)) {
    const out: Record<string, unknown> = { ...base };
    for (const k of Object.keys(over)) out[k] = k in base ? deepMerge(base[k], over[k]) : over[k];
    return out as T;
  }
  return (typeof over === typeof base || base === undefined ? over : base) as T;
}
