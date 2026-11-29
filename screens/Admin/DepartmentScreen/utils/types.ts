export interface Department {
  id: number;
  name: string;
  code: string;
  headTeacher: string;
  headTeacherInitials: string;
  teacherCount: number;
  subjectCount: number;
  studentCount: number;
  avgScore: number;
  grade: string;
  status: 'active' | 'inactive';
  subjects: string[]
}
