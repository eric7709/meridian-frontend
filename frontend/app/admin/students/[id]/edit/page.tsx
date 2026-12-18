'use client';

import Link from 'next/link';
import { useParams } from 'next/navigation';
import StudentRegistrationScreen from '@/screens/Admin/StudentRegistrationScreen/ui/StudentRegistrationScreen';

export default function Page() {
  const params = useParams<{ id: string }>();
  const studentId = Number(params.id);

  if (!Number.isSafeInteger(studentId) || studentId <= 0) {
    return (
      <div role="alert" className="rounded-2xl border bg-white p-10 text-center text-sm text-red-600">
        Invalid student ID. <Link href="/admin/students" className="font-semibold text-blue-600">Back to students</Link>
      </div>
    );
  }

  return <StudentRegistrationScreen studentId={studentId} />;
}
