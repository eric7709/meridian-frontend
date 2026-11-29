import type { ClassRoom } from './types';

export const ALL_CLASSROOMS: ClassRoom[] = [
  { id: 1, createdAt: '2026-09-01T08:00:00', updatedAt: '2026-09-01T08:00:00', name: 'SS1 A', level: 'SS1', arm: 'A', formTeacherId: 1, sessionId: 1, sessionLabel: '2026/2027', formTeacherName: 'Mr. O. Adeyemi' },
  { id: 2, createdAt: '2026-09-01T08:00:00', updatedAt: '2026-09-01T08:00:00', name: 'SS1 B', level: 'SS1', arm: 'B', formTeacherId: 2, sessionId: 1, sessionLabel: '2026/2027', formTeacherName: 'Mrs. C. Belo' },
  { id: 3, createdAt: '2026-09-01T08:00:00', updatedAt: '2026-09-01T08:00:00', name: 'SS2 A', level: 'SS2', arm: 'A', formTeacherId: 3, sessionId: 1, sessionLabel: '2026/2027', formTeacherName: 'Mr. Eze' },
  { id: 4, createdAt: '2026-09-01T08:00:00', updatedAt: '2026-09-01T08:00:00', name: 'SS2 B', level: 'SS2', arm: 'B', formTeacherId: null, sessionId: 1, sessionLabel: '2026/2027', formTeacherName: null },
  { id: 5, createdAt: '2025-09-01T08:00:00', updatedAt: '2025-09-01T08:00:00', name: 'SS3 A', level: 'SS3', arm: 'A', formTeacherId: 4, sessionId: 2, sessionLabel: '2025/2026', formTeacherName: 'Ms. Nwosu' },
  { id: 6, createdAt: '2025-09-01T08:00:00', updatedAt: '2025-09-01T08:00:00', name: 'SS3 B', level: 'SS3', arm: 'B', formTeacherId: 5, sessionId: 2, sessionLabel: '2025/2026', formTeacherName: 'Mrs. Okoro' },
];

export const LEVELS = [
  { value: 'JSS1', label: 'JSS1' },
  { value: 'JSS2', label: 'JSS2' },
  { value: 'JSS3', label: 'JSS3' },
  { value: 'SS1',  label: 'SS1'  },
  { value: 'SS2',  label: 'SS2'  },
  { value: 'SS3',  label: 'SS3'  },
];

export const ARMS = [
  { value: 'A', label: 'A' },
  { value: 'B', label: 'B' },
  { value: 'C', label: 'C' },
];

export const SESSIONS = [
  { value: '1', label: '2026/2027' },
  { value: '2', label: '2025/2026' },
];

export const TEACHERS = [
  { value: 't1', label: 'Mr. O. Adeyemi' },
  { value: 't2', label: 'Mrs. C. Belo' },
  { value: 't3', label: 'Mr. Eze' },
  { value: 't4', label: 'Ms. Nwosu' },
  { value: 't5', label: 'Mrs. Okoro' },
  { value: 't6', label: 'Mr. Ibrahim' },
];

export const PAGE_SIZE = 10;
