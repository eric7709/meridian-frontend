'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { Plus } from 'lucide-react';
import { useAuthStore } from '@/features/auth/hooks/useAuthStore';
import PageHeader, { primaryButton } from '../../shared/ui/PageHeader';
import { greeting } from '../../shared/utils/format';

export default function DashboardHeader() {
  const user = useAuthStore((state) => state.user);
  // Date-dependent text is set after mount so server and client markup agree.
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => setNow(new Date()), []);

  const firstName = user?.fullName?.split(' ')[0];
  const title = now ? `${greeting(now)}${firstName ? `, ${firstName}` : ''}` : 'Teacher Dashboard';
  const dateLine = now
    ? now.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' })
    : 'Your classes, result sheets and announcements.';

  return (
    <PageHeader
      title={title}
      description={dateLine}
      actions={
        <Link href="/teacher/subjects" className={primaryButton}>
          <Plus size={14} aria-hidden="true" />
          Enter results
        </Link>
      }
    />
  );
}
