import type { Department } from './types';

export const ALL_DEPARTMENTS: Department[] = [
  { id: 1, name: 'Science Department', code: 'SCI', headTeacher: 'Mr. O. Adeyemi', headTeacherInitials: 'OA', teacherCount: 12, subjectCount: 7, studentCount: 284, avgScore: 78.4, grade: 'B2', status: 'active' },
  { id: 2, name: 'Arts & Humanities',  code: 'ART', headTeacher: 'Mrs. C. Belo',   headTeacherInitials: 'CB', teacherCount: 9,  subjectCount: 6, studentCount: 212, avgScore: 74.2, grade: 'B2', status: 'active' },
  { id: 3, name: 'Commercial Studies', code: 'COM', headTeacher: 'Mr. Eze',        headTeacherInitials: 'ME', teacherCount: 7,  subjectCount: 5, studentCount: 168, avgScore: 76.8, grade: 'B2', status: 'active' },
  { id: 4, name: 'Languages',          code: 'LNG', headTeacher: 'Ms. Nwosu',      headTeacherInitials: 'MN', teacherCount: 6,  subjectCount: 4, studentCount: 140, avgScore: 81.5, grade: 'A1', status: 'active' },
  { id: 5, name: 'Vocational Studies', code: 'VOC', headTeacher: 'Mrs. Okoro',     headTeacherInitials: 'MO', teacherCount: 4,  subjectCount: 3, studentCount: 92,  avgScore: 72.0, grade: 'B3', status: 'inactive' },
];

export const PAGE_SIZE = 10;
