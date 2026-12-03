// Nội dung trang được lưu trong src/content/*.json để chủ web sửa qua trang /admin.
// File này chỉ đọc JSON và gắn kiểu dữ liệu, không cần sửa chữ ở đây.
import { Course, ChemicalProduct, BeforeAfterCase, DiagnosticMaterial, DiagnosticIssue } from '../types';
import site from '../content/site.json';
import courses from '../content/courses.json';
import chemicals from '../content/chemicals.json';
import students from '../content/students.json';
import faqs from '../content/faqs.json';
import diagnostic from '../content/diagnostic.json';
import beforeAfter from '../content/before-after.json';

export const FOXLAB_INFO = site;
export const COURSES = courses.items as Course[];
export const CHEMICAL_PRODUCTS = chemicals.items as ChemicalProduct[];
export const DIAGNOSTIC_MATERIALS = diagnostic.materials as DiagnosticMaterial[];
export const DIAGNOSTIC_ISSUES = diagnostic.issues as DiagnosticIssue[];
export const BEFORE_AFTER_CASES = beforeAfter.items as BeforeAfterCase[];
export const STUDENT_WORKSHOPS = students.items;
export const FAQS = faqs.items;
import home from '../content/home.json';
export const HOME = home;
