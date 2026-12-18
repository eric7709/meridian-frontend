'use client';

import Link from 'next/link';
import { ChevronLeft, Loader2 } from 'lucide-react';
import StaffDetailsHeader from './StaffDetailsHeader';
import StaffDetailsSummary from './StaffDetailsSummary';
import StaffDetailsContact from './StaffDetailsContact';
import StaffDetailsBackground from './StaffDetailsBackground';
import StaffDetailsAssignments from './StaffDetailsAssignments';
import StaffDetailsLeave from './StaffDetailsLeave';
import { useGetStaff } from '@/features/staff/hooks/useGetStaff';
import { useSearchTeachingAssignments } from '@/features/teachingAssignment/hooks/useSearchTeachingAssignments';
import { useSearchLeaveRequests } from '@/features/leaveRequest/hooks/useSearchLeaveRequests';

export default function StaffDetailsScreen({ staffId }: { staffId: number }) {
  const validId = Number.isFinite(staffId) && staffId > 0 ? staffId : undefined;
  const staff = useGetStaff(validId);
  const isTeacher = staff.data?.staffRole === 'TEACHER';
  const assignments = useSearchTeachingAssignments(
    { teacherId: validId, page: 1, limit: 100, sortBy: 'id', sortDirection: 'asc' },
    { enabled: isTeacher },
  );
  const leave = useSearchLeaveRequests(
    { staffId: validId, page: 1, limit: 10, sortBy: 'fromDate', sortDirection: 'desc' },
    { enabled: validId != null },
  );

  const back = (
    <Link
      href="/admin/staff"
      className="inline-flex items-center gap-1 text-[12px] font-semibold text-[#5B6475] hover:text-[#2F5BEA]"
    >
      <ChevronLeft size={14} /> Back to staff directory
    </Link>
  );

  if (validId && staff.isPending) {
    return (
      <div className="flex items-center justify-center gap-2 p-16 text-[13px] text-[#8A94A6]">
        <Loader2 size={16} className="animate-spin" /> Loading staff member...
      </div>
    );
  }

  if (!validId || staff.isError || !staff.data) {
    return (
      <div className="space-y-3 p-8 text-center">
        <p className="text-[14px] font-semibold text-[#C62828]">Staff record unavailable</p>
        {back}
      </div>
    );
  }

  return (
    <div className="min-h-full font-sans text-slate-800">
      <div className="space-y-4">
        {back}

        <div className="rounded-xl border border-[#E6E9F0] bg-white p-5 shadow-[0_2px_12px_rgba(20,33,61,0.04)]">
          <StaffDetailsHeader staff={staff.data} />
        </div>

        <StaffDetailsSummary staff={staff.data} />

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
          <div className="space-y-4">
            <StaffDetailsContact staff={staff.data} />
            <StaffDetailsBackground staff={staff.data} />
          </div>
          <div className="space-y-4">
            {isTeacher && (
              <StaffDetailsAssignments assignments={assignments.data?.data ?? []} isLoading={assignments.isPending} />
            )}
            <StaffDetailsLeave requests={leave.data?.data ?? []} isLoading={leave.isPending} />
          </div>
        </div>
      </div>
    </div>
  );
}
