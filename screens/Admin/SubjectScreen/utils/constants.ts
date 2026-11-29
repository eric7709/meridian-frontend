import type { SubjectResponse } from './types';

export const ALL_SUBJECTS: SubjectResponse[] = [
  { id: 1, createdAt: '2026-09-01T08:00:00', updatedAt: '2026-09-01T08:00:00', name: 'Mathematics',        code: 'MTH', level: 'SS',  departmentId: 1, departmentName: 'Science Department' },
  { id: 2, createdAt: '2026-09-01T08:00:00', updatedAt: '2026-09-01T08:00:00', name: 'Further Mathematics', code: 'FMTH', level: 'SS',  departmentId: 1, departmentName: 'Science Department' },
  { id: 3, createdAt: '2026-09-01T08:00:00', updatedAt: '2026-09-01T08:00:00', name: 'English Language',   code: 'ENG', level: 'ALL', departmentId: 2, departmentName: 'Arts & Humanities' },
  { id: 4, createdAt: '2026-09-01T08:00:00', updatedAt: '2026-09-01T08:00:00', name: 'Physics',            code: 'PHY', level: 'SS',  departmentId: 1, departmentName: 'Science Department' },
  { id: 5, createdAt: '2026-09-01T08:00:00', updatedAt: '2026-09-01T08:00:00', name: 'Chemistry',          code: 'CHM', level: 'SS',  departmentId: 1, departmentName: 'Science Department' },
  { id: 6, createdAt: '2026-09-01T08:00:00', updatedAt: '2026-09-01T08:00:00', name: 'Biology',            code: 'BIO', level: 'SS',  departmentId: 1, departmentName: 'Science Department' },
  { id: 7, createdAt: '2026-09-01T08:00:00', updatedAt: '2026-09-01T08:00:00', name: 'Economics',          code: 'ECO', level: 'SS',  departmentId: 3, departmentName: 'Commercial Studies' },
  { id: 8, createdAt: '2026-09-01T08:00:00', updatedAt: '2026-09-01T08:00:00', name: 'Basic Science',      code: 'BSC', level: 'JSS', departmentId: 1, departmentName: 'Science Department' },
  { id: 9, createdAt: '2026-09-01T08:00:00', updatedAt: '2026-09-01T08:00:00', name: 'Civic Education',    code: 'CIV', level: 'JSS', departmentId: 2, departmentName: 'Arts & Humanities' },
];

export const LEVELS = [
  { value: 'JSS', label: 'JSS' },
  { value: 'SS',  label: 'SS'  },
  { value: 'ALL', label: 'All Levels' },
];

export const DEPARTMENTS = [
  { value: '',   label: 'All Departments' },
  { value: '1',  label: 'Science Department' },
  { value: '2',  label: 'Arts & Humanities' },
  { value: '3',  label: 'Commercial Studies' },
  { value: '4',  label: 'Languages' },
  { value: '5',  label: 'Vocational Studies' },
];

export const PAGE_SIZE = 10;
