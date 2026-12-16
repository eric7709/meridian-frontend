'use client';

import Link from 'next/link';
import { useParams } from 'next/navigation';
import StaffRegistrationScreen from '@/screens/Admin/StaffRegistrationScreen/ui/StaffRegistrationScreen';

export default function Page() {
  const params = useParams<{ id: string }>();
  const staffId = Number(params.id);

  if (!Number.isSafeInteger(staffId) || staffId <= 0) {
    return (
      <div role="alert" className="rounded-2xl border bg-white p-10 text-center text-sm text-red-600">
        Invalid staff ID. <Link href="/admin/staff" className="font-semibold text-blue-600">Back to staff</Link>
      </div>
    );
  }

  return <StaffRegistrationScreen staffId={staffId} />;
}
