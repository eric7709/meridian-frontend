export const SUBJECT_DETAIL = {
  id: 1,
  name: 'Mathematics',
  code: 'MTH',
  level: 'SS',
  departmentId: 1,
  departmentName: 'Science Department',
  teacherCount: 4,
  classCount: 6,
  studentCount: 248,
  avgScore: 78.4,
  grade: 'B2',
  passRate: 92,
};

export const SUMMARY_STATS = [
  { title: 'Classes',   value: '6',   sub: 'SS1-SS3, all arms' },
  { title: 'Teachers',  value: '4',   sub: 'Assigned this term' },
  { title: 'Students',  value: '248', sub: 'Across all classes' },
  { title: 'Average',   value: '78.4', sub: 'B2 - Very good', highlight: true },
  { title: 'Pass rate', value: '92%', sub: '>= 50/100 this term' },
];

export const PERFORMANCE_DATA = [
  { term: '2024/25 - T3', value: 72, isCurrent: false },
  { term: '2025/26 - T1', value: 75, isCurrent: false },
  { term: '2025/26 - T2', value: 77, isCurrent: false },
  { term: '2025/26 - T3', value: 81, isCurrent: false },
  { term: '2026/27 - T1', value: 78, isCurrent: true },
];

export const GRADE_DISTRIBUTION = [
  { grade: 'A1', count: 32, color: '#2E7D32', percent: 13 },
  { grade: 'B2', count: 58, color: '#1565C0', percent: 23 },
  { grade: 'B3', count: 71, color: '#2F5BEA', percent: 29 },
  { grade: 'C4', count: 49, color: '#F57F17', percent: 20 },
  { grade: 'C5', count: 22, color: '#EF6C00', percent: 9 },
  { grade: 'D7', count: 12, color: '#C62828', percent: 5 },
  { grade: 'F9', count: 4,  color: '#B71C1C', percent: 1 },
];

export const CLASS_PERFORMANCE = [
  { className: 'SS1 A', teacher: 'Mr. O. Adeyemi', students: 42, avg: 82, grade: 'A1', passRate: 96 },
  { className: 'SS1 B', teacher: 'Mr. O. Adeyemi', students: 40, avg: 79, grade: 'B2', passRate: 93 },
  { className: 'SS2 A', teacher: 'Mrs. C. Belo',   students: 42, avg: 77, grade: 'B2', passRate: 91 },
  { className: 'SS2 B', teacher: 'Mrs. C. Belo',   students: 38, avg: 75, grade: 'B2', passRate: 89 },
  { className: 'SS3 A', teacher: 'Mr. Eze',        students: 44, avg: 78, grade: 'B2', passRate: 92 },
  { className: 'SS3 B', teacher: 'Ms. Nwosu',      students: 42, avg: 74, grade: 'B2', passRate: 88 },
];

export const TEACHER_ASSIGNMENTS = [
  { id: 1, teacher: 'Mr. O. Adeyemi', initials: 'OA', classes: ['SS1 A', 'SS1 B'], students: 82, avg: 80.5 },
  { id: 2, teacher: 'Mrs. C. Belo',   initials: 'CB', classes: ['SS2 A', 'SS2 B'], students: 80, avg: 76.0 },
  { id: 3, teacher: 'Mr. Eze',        initials: 'ME', classes: ['SS3 A'],          students: 44, avg: 78.0 },
  { id: 4, teacher: 'Ms. Nwosu',      initials: 'MN', classes: ['SS3 B'],          students: 42, avg: 74.0 },
  { id: 5, teacher: 'Mr. Ibrahim',    initials: 'MI', classes: ['SS1 A'],          students: 38, avg: 77.5 },
];

export const TOP_STUDENTS = [
  { id: 1, name: 'Adaeze Okafor',   className: 'SS1 A', score: 94, grade: 'A1' },
  { id: 2, name: 'Chinedu Balogun', className: 'SS2 A', score: 92, grade: 'A1' },
  { id: 3, name: 'Fatima Yusuf',    className: 'SS1 A', score: 90, grade: 'A1' },
  { id: 4, name: 'Tunde Adeyemi',   className: 'SS3 A', score: 88, grade: 'A1' },
  { id: 5, name: 'Ngozi Eze',       className: 'SS2 B', score: 86, grade: 'A1' },
];
