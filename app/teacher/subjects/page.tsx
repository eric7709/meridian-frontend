import type { Metadata } from 'next';
import SubjectsScreen from '@/screens/Teacher/SubjectsScreen/ui/SubjectsScreen';

export const metadata: Metadata = { title: 'My subjects' };

export default function TeacherSubjectsPage() {
  return <SubjectsScreen />;
}
