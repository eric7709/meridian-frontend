import AdminStaffDirectoryScreen from '@/screens/adminStaffDirectoryScreen/ui/AdminStaffDirectoryScreen';
import { Suspense } from 'react';

export default function Page() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <AdminStaffDirectoryScreen />
    </Suspense>
  );
}