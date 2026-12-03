// Nội dung mặc định của trang (lưu trong repo). Khi chủ web sửa trên trang và bấm Lưu,
// bản sửa được lưu trên Firebase và sẽ được ưu tiên hiển thị thay cho các giá trị này.
import site from './site.json';
import home from './home.json';
import chemicals from './chemicals.json';
import courses from './courses.json';
import students from './students.json';

export const DEFAULT_CONTENT = { site, home, chemicals, courses, students };
export type Content = typeof DEFAULT_CONTENT;
