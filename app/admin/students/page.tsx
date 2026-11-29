import StudentDirectoryScreen from '@/screens/Admin/StudentDirectoryScreen/ui/StudentDirectoryScreen';
import { Suspense } from 'react';

export default function Page() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <StudentDirectoryScreen />
    </Suspense>
  );
}