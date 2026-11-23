import type { Metadata } from 'next';
import TeacherSubjectsScreen from '@/screens/teacherSubjectsScreen/ui/TeacherSubjectsScreen';

export const metadata: Metadata = { title: 'My subjects' };

export default function TeacherSubjectsPage() {
  return <TeacherSubjectsScreen />;
}
