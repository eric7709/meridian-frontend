export const DETAIL_SUMMARY = [
  { title: 'Total students',   value: '284', sub: 'Across 6 classes' },
  { title: 'Teachers',         value: '12',  sub: '8 full-time · 4 part-time' },
  { title: 'Subjects offered', value: '7',   sub: 'All core + electives' },
  { title: 'Avg. score',       value: '78.4', sub: 'B2 · Very good', highlight: true },
];

export const DETAIL_PERFORMANCE = [
  { term: '2024/25 · T3', value: 71, isCurrent: false },
  { term: '2025/26 · T1', value: 74, isCurrent: false },
  { term: '2025/26 · T2', value: 76, isCurrent: false },
  { term: '2025/26 · T3', value: 80, isCurrent: false },
  { term: '2026/27 · T1', value: 84, isCurrent: true },
];

export const DETAIL_SUBJECTS = [
  { name: 'Mathematics', avg: 82, students: 48 },
  { name: 'Physics',     avg: 76, students: 42 },
  { name: 'Chemistry',   avg: 79, students: 41 },
  { name: 'Biology',     avg: 74, students: 39 },
];

export const DETAIL_TEACHERS = [
  { id: 1, name: 'Mr. O. Adeyemi', subject: 'Mathematics',   classes: 4, students: 156, status: 'active' as const },
  { id: 2, name: 'Mrs. C. Belo',   subject: 'English',       classes: 3, students: 142, status: 'active' as const },
  { id: 3, name: 'Mr. Eze',        subject: 'Physics',       classes: 4, students: 128, status: 'active' as const },
  { id: 4, name: 'Ms. Nwosu',      subject: 'Chemistry',     classes: 3, students: 117, status: 'active' as const },
  { id: 5, name: 'Mrs. Okoro',     subject: 'Biology',       classes: 2, students: 88,  status: 'leave'  as const },
  { id: 6, name: 'Mr. Ibrahim',    subject: 'Further Maths', classes: 2, students: 64,  status: 'active' as const },
];
