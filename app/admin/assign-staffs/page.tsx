import AssignmentsScreen from '@/screens/Admin/AssignmentScreen/ui/AssignmentsScreen';
import { Suspense } from 'react';

export default function Page() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <AssignmentsScreen />
    </Suspense>
  );
}