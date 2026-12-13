import type { EnrollmentResponse } from './types';

export const ALL_PLACEMENTS: EnrollmentResponse[] = [
  { id: 1, createdAt: '2026-09-01T08:00:00', updatedAt: '2026-09-01T08:00:00', enrolledOn: '2026-09-01', studentId: 1, classId: 3, classRoomName: 'SS2 A', sessionId: 1, sessionLabel: '2026/2027', studentName: 'Adaeze Okafor',   studentNo: 'MER/2026/001', className: 'SS2 A' },
  { id: 2, createdAt: '2026-09-01T08:00:00', updatedAt: '2026-09-01T08:00:00', enrolledOn: '2026-09-01', studentId: 2, classId: 3, classRoomName: 'SS2 A', sessionId: 1, sessionLabel: '2026/2027', studentName: 'Chinedu Balogun', studentNo: 'MER/2026/002', className: 'SS2 A' },
  { id: 3, createdAt: '2026-09-01T08:00:00', updatedAt: '2026-09-01T08:00:00', enrolledOn: '2026-09-01', studentId: 3, classId: 3, classRoomName: 'SS2 A', sessionId: 1, sessionLabel: '2026/2027', studentName: 'Fatima Yusuf',    studentNo: 'MER/2026/003', className: 'SS2 A' },
  { id: 4, createdAt: '2026-09-01T08:00:00', updatedAt: '2026-09-01T08:00:00', enrolledOn: '2026-09-01', studentId: 4, classId: 4, classRoomName: 'SS2 B', sessionId: 1, sessionLabel: '2026/2027', studentName: 'Tunde Adeyemi',   studentNo: 'MER/2026/004', className: 'SS2 B' },
  { id: 5, createdAt: '2026-09-01T08:00:00', updatedAt: '2026-09-01T08:00:00', enrolledOn: '2026-09-01', studentId: 5, classId: 4, classRoomName: 'SS2 B', sessionId: 1, sessionLabel: '2026/2027', studentName: 'Ngozi Eze',       studentNo: 'MER/2026/005', className: 'SS2 B' },
  { id: 6, createdAt: '2026-09-01T08:00:00', updatedAt: '2026-09-01T08:00:00', enrolledOn: '2026-09-01', studentId: 6, classId: 1, classRoomName: 'JSS1 A', sessionId: 1, sessionLabel: '2026/2027', studentName: 'Ibrahim Musa',    studentNo: 'MER/2026/006', className: 'JSS1 A' },
  { id: 7, createdAt: '2025-09-01T08:00:00', updatedAt: '2025-09-01T08:00:00', enrolledOn: '2025-09-01', studentId: 7, classId: 5, classRoomName: 'JSS3 A', sessionId: 2, sessionLabel: '2025/2026', studentName: 'Blessing Okoro',  studentNo: 'MER/2025/001', className: 'JSS3 A' },
  { id: 8, createdAt: '2025-09-01T08:00:00', updatedAt: '2025-09-01T08:00:00', enrolledOn: '2025-09-01', studentId: 8, classId: 5, classRoomName: 'JSS3 A', sessionId: 2, sessionLabel: '2025/2026', studentName: 'Samuel Nwosu',    studentNo: 'MER/2025/002', className: 'JSS3 A' },
];

export const CLASSES = [
  { value: '1',  label: 'JSS1 A' }, { value: '2',  label: 'JSS1 B' },
  { value: '3',  label: 'JSS2 A' }, { value: '4',  label: 'JSS2 B' },
  { value: '5',  label: 'JSS3 A' }, { value: '6',  label: 'SS1 A' },
  { value: '7',  label: 'SS1 B' },  { value: '8',  label: 'SS2 A' },
  { value: '9',  label: 'SS2 B' },  { value: '10', label: 'SS3 A' },
  { value: '11', label: 'SS3 B' },
];

export const SESSIONS = [
  { value: '1', label: '2026/2027' },
  { value: '2', label: '2025/2026' },
];

export const STUDENTS = [
  { value: '1', label: 'Adaeze Okafor (MER/2026/001)' },
  { value: '2', label: 'Chinedu Balogun (MER/2026/002)' },
  { value: '3', label: 'Fatima Yusuf (MER/2026/003)' },
  { value: '4', label: 'Tunde Adeyemi (MER/2026/004)' },
  { value: '5', label: 'Ngozi Eze (MER/2026/005)' },
  { value: '6', label: 'Ibrahim Musa (MER/2026/006)' },
  { value: '7', label: 'Blessing Okoro (MER/2025/001)' },
  { value: '8', label: 'Samuel Nwosu (MER/2025/002)' },
];

export const PAGE_SIZE = 10;
