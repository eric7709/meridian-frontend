import type { TeacherSubject } from './subjectTypes';

export const CURRENT_SESSION_LABEL = 'First Term · 2026/27';

export const DUMMY_TEACHER_SUBJECTS: TeacherSubject[] = [
  { id: 'sub-1', subject: 'Mathematics', className: 'SS2 A', studentCount: 38, term: 'First Term' },
  { id: 'sub-2', subject: 'Mathematics', className: 'SS2 B', studentCount: 36, term: 'First Term' },
  { id: 'sub-3', subject: 'Mathematics', className: 'SS3 A', studentCount: 40, term: 'First Term' },
  { id: 'sub-4', subject: 'Further Mathematics', className: 'SS3 A', studentCount: 22, term: 'First Term' },
  { id: 'sub-5', subject: 'Mathematics', className: 'SS1 C', studentCount: 41, term: 'First Term' },
  { id: 'sub-6', subject: 'Further Mathematics', className: 'SS2 A', studentCount: 18, term: 'First Term' },
];
