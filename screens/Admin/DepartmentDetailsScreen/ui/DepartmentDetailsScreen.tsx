// screens/Admin/DepartmentDetailsScreen/ui/DepartmentDetailsScreen.tsx
'use client';

import Link from 'next/link';
import { ChevronLeft } from 'lucide-react';
import { useRouter, usePathname, useSearchParams } from 'next/navigation';
import DepartmentDetailsHeader from './DepartmentDetailsHeader';
import DepartmentDetailsSummary from './DepartmentDetailsSummary';
import DepartmentDetailsPerformanceChart from './DepartmentDetailsPerformanceChart';
import DepartmentDetailsSubjects from './DepartmentDetailsSubjects';
import DepartmentDetailsTeachers from './DepartmentDetailsTeachers';

// ───────────────────────────────────────────────────────────
// Session options — swap for API later
// ───────────────────────────────────────────────────────────
const SESSIONS = [
  { value: 'all', label: 'All sessions' },
  { value: 's1',  label: '2026/2027' },
  { value: 's2',  label: '2025/2026' },
  { value: 's3',  label: '2024/2025' },
];

interface DepartmentDetailsScreenProps {
  department: {
    id: number;
    name: string;
    code: string;
    headTeacher: string;
  };
}

export default function DepartmentDetailsScreen({
  department,
}: DepartmentDetailsScreenProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  // ── Session filter — URL-backed ──────────────────────────
  const selectedSessionId = searchParams.get('session') || 'all';

  const updateQueryParams = (key: string, value: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (value === '' || value === 'all') {
      params.delete(key);
    } else {
      params.set(key, value);
    }
    router.replace(`${pathname}?${params.toString()}`, { scroll: false });
  };

  return (
    <div className="min-h-full font-sans text-slate-800">
      <div className="space-y-4">
        {/* Header card */}
        <div className="rounded-xl border border-[#E6E9F0] bg-white p-5 shadow-[0_2px_12px_rgba(20,33,61,0.04)]">
          <DepartmentDetailsHeader
            departmentName={department.name}
            departmentCode={department.code}
            headTeacher={department.headTeacher}
            sessions={SESSIONS}
            selectedSessionId={selectedSessionId}
            onSessionChange={(v) => updateQueryParams('session', v)}
          />
        </div>

        {/* Summary strip */}
        <DepartmentDetailsSummary />

        {/* Chart + subjects */}
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          <DepartmentDetailsPerformanceChart />
          <DepartmentDetailsSubjects />
        </div>

        {/* Teachers table */}
        <DepartmentDetailsTeachers />
      </div>
    </div>
  );
}