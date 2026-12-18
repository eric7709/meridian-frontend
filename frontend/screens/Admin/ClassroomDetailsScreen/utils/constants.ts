export const CLASSROOM_DETAIL = {
  id: 3,
  name: 'SS2 A',
  level: 'SS2',
  arm: 'A',
  sessionLabel: '2026/2027',
  formTeacherName: 'Mr. Eze',
  studentCount: 42,
  subjectCount: 7,
  teacherCount: 8,
  avgScore: 78.6,
  grade: 'B2',
  attendanceRate: 94,
};

export const SUMMARY_STATS = [
  { title: 'Students', value: '42', sub: '32 boys · 10 girls' },
  { title: 'Subjects', value: '7', sub: 'All core + 2 electives' },
  { title: 'Teachers', value: '8', sub: 'Assignments this term' },
  { title: 'Class average', value: '78.6', sub: 'B2 · Very good', highlight: true },
  { title: 'Attendance', value: '94%', sub: 'This term to date' },
];

export const PERFORMANCE_DATA = [
  { term: '2024/25 · T3', value: 71, isCurrent: false },
  { term: '2025/26 · T1', value: 74, isCurrent: false },
  { term: '2025/26 · T2', value: 76, isCurrent: false },
  { term: '2025/26 · T3', value: 80, isCurrent: false },
  { term: '2026/27 · T1', value: 78, isCurrent: true },
];

export const SUBJECTS = [
  { name: 'Mathematics',        teacher: 'Mr. O. Adeyemi', avg: 82, students: 42 },
  { name: 'English Language',   teacher: 'Mrs. C. Belo',   avg: 79, students: 42 },
  { name: 'Physics',            teacher: 'Mr. Eze',        avg: 76, students: 42 },
  { name: 'Chemistry',          teacher: 'Ms. Nwosu',      avg: 74, students: 41 },
  { name: 'Biology',            teacher: 'Mrs. Okoro',     avg: 81, students: 40 },
  { name: 'Further Mathematics', teacher: 'Mr. O. Adeyemi', avg: 72, students: 18 },
  { name: 'Economics',          teacher: 'Mr. Ibrahim',    avg: 84, students: 24 },
];

export const STUDENTS = [
  { id: 1, name: 'Adaeze Okafor',    admissionNo: 'MER/2026/001', gender: 'F', avgScore: 88, grade: 'A1', status: 'active' as const },
  { id: 2, name: 'Chinedu Balogun',  admissionNo: 'MER/2026/002', gender: 'M', avgScore: 85, grade: 'A1', status: 'active' as const },
  { id: 3, name: 'Fatima Yusuf',     admissionNo: 'MER/2026/003', gender: 'F', avgScore: 81, grade: 'A1', status: 'active' as const },
  { id: 4, name: 'Tunde Adeyemi',    admissionNo: 'MER/2026/004', gender: 'M', avgScore: 76, grade: 'B2', status: 'active' as const },
  { id: 5, name: 'Ngozi Eze',        admissionNo: 'MER/2026/005', gender: 'F', avgScore: 74, grade: 'B2', status: 'active' as const },
  { id: 6, name: 'Ibrahim Musa',     admissionNo: 'MER/2026/006', gender: 'M', avgScore: 68, grade: 'B3', status: 'active' as const },
  { id: 7, name: 'Blessing Okoro',   admissionNo: 'MER/2026/007', gender: 'F', avgScore: 82, grade: 'A1', status: 'leave'  as const },
  { id: 8, name: 'Samuel Nwosu',     admissionNo: 'MER/2026/008', gender: 'M', avgScore: 71, grade: 'B3', status: 'active' as const },
];
export interface TimetableEntry {
  period: number;
  startTime: string;
  endTime: string;
  subject: string;
  teacher: string;
  room?: string;
  isBreak?: boolean;
}

export interface TimetableDay {
  day: string;
  periods: TimetableEntry[];
}

export const TIMETABLE: TimetableDay[] = [
  {
    day: 'Mon',
    periods: [
      { period: 1, startTime: '08:00', endTime: '08:45', subject: 'Mathematics', teacher: 'Mr. O. Adeyemi', room: 'R12' },
      { period: 2, startTime: '08:45', endTime: '09:30', subject: 'English', teacher: 'Mrs. C. Belo', room: 'R12' },
      { period: 3, startTime: '09:30', endTime: '10:00', subject: 'Break', teacher: '', isBreak: true },
      { period: 4, startTime: '10:00', endTime: '10:45', subject: 'Physics', teacher: 'Mr. Eze', room: 'Lab 2' },
      { period: 5, startTime: '10:45', endTime: '11:30', subject: 'Chemistry', teacher: 'Ms. Nwosu', room: 'Lab 1' },
      { period: 6, startTime: '11:30', endTime: '12:15', subject: 'Biology', teacher: 'Mrs. Okoro', room: 'R12' },
      { period: 7, startTime: '12:15', endTime: '13:00', subject: 'Economics', teacher: 'Mr. Ibrahim', room: 'R12' },
      { period: 8, startTime: '13:00', endTime: '13:45', subject: 'Further Maths', teacher: 'Mr. O. Adeyemi', room: 'R12' },
    ],
  },
  {
    day: 'Tue',
    periods: [
      { period: 1, startTime: '08:00', endTime: '08:45', subject: 'Biology', teacher: 'Mrs. Okoro', room: 'R12' },
      { period: 2, startTime: '08:45', endTime: '09:30', subject: 'Physics', teacher: 'Mr. Eze', room: 'Lab 2' },
      { period: 3, startTime: '09:30', endTime: '10:00', subject: 'Break', teacher: '', isBreak: true },
      { period: 4, startTime: '10:00', endTime: '10:45', subject: 'Mathematics', teacher: 'Mr. O. Adeyemi', room: 'R12' },
      { period: 5, startTime: '10:45', endTime: '11:30', subject: 'English', teacher: 'Mrs. C. Belo', room: 'R12' },
    ],
  },
  {
    day: 'Wed',
    periods: [
      { period: 1, startTime: '08:00', endTime: '08:45', subject: 'English', teacher: 'Mrs. C. Belo', room: 'R12' },
      { period: 2, startTime: '08:45', endTime: '09:30', subject: 'Mathematics', teacher: 'Mr. O. Adeyemi', room: 'R12' },
      { period: 3, startTime: '09:30', endTime: '10:00', subject: 'Break', teacher: '', isBreak: true },
      { period: 4, startTime: '10:00', endTime: '10:45', subject: 'Chemistry', teacher: 'Ms. Nwosu', room: 'Lab 1' },
      { period: 5, startTime: '10:45', endTime: '11:30', subject: 'Biology', teacher: 'Mrs. Okoro', room: 'R12' },
      { period: 6, startTime: '11:30', endTime: '12:15', subject: 'Economics', teacher: 'Mr. Ibrahim', room: 'R12' },
    ],
  },
  {
    day: 'Thu',
    periods: [
      { period: 1, startTime: '08:00', endTime: '08:45', subject: 'Physics', teacher: 'Mr. Eze', room: 'Lab 2' },
      { period: 2, startTime: '08:45', endTime: '09:30', subject: 'Further Maths', teacher: 'Mr. O. Adeyemi', room: 'R12' },
      { period: 3, startTime: '09:30', endTime: '10:00', subject: 'Break', teacher: '', isBreak: true },
      { period: 4, startTime: '10:00', endTime: '10:45', subject: 'English', teacher: 'Mrs. C. Belo', room: 'R12' },
      { period: 5, startTime: '10:45', endTime: '11:30', subject: 'Economics', teacher: 'Mr. Ibrahim', room: 'R12' },
      { period: 6, startTime: '11:30', endTime: '12:15', subject: 'Mathematics', teacher: 'Mr. O. Adeyemi', room: 'R12' },
      { period: 7, startTime: '12:15', endTime: '13:00', subject: 'Chemistry', teacher: 'Ms. Nwosu', room: 'Lab 1' },
    ],
  },
  {
    day: 'Fri',
    periods: [
      { period: 1, startTime: '08:00', endTime: '08:45', subject: 'Chemistry', teacher: 'Ms. Nwosu', room: 'Lab 1' },
      { period: 2, startTime: '08:45', endTime: '09:30', subject: 'Economics', teacher: 'Mr. Ibrahim', room: 'R12' },
      { period: 3, startTime: '09:30', endTime: '10:00', subject: 'Break', teacher: '', isBreak: true },
      { period: 4, startTime: '10:00', endTime: '10:45', subject: 'Mathematics', teacher: 'Mr. O. Adeyemi', room: 'R12' },
      { period: 5, startTime: '10:45', endTime: '11:30', subject: 'Biology', teacher: 'Mrs. Okoro', room: 'R12' },
    ],
  },
];