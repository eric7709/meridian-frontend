import AdminStudentDirectoryScreen from '@/screens/adminStudentDirectoryScreen/ui/AdminStudentDirectoryScreen';
import { Suspense } from 'react';

export default function Page() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <AdminStudentDirectoryScreen />
    </Suspense>
  );
}