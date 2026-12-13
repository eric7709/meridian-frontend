import StaffDirectoryScreen from '@/screens/Admin/StaffDirectoryScreen/ui/StaffDirectoryScreen';
import { Suspense } from 'react';

export default function Page() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <StaffDirectoryScreen />
    </Suspense>
  );
}