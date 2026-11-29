// screens/Admin/SubjectDetailsScreen/ui/SubjectDetailsScreen.tsx
'use client';

import { useRouter, usePathname, useSearchParams } from 'next/navigation';
import SubjectDetailsHeader from './SubjectDetailsHeader';
import SubjectDetailsSummary from './SubjectDetailsSummary';
import SubjectDetailsPerformanceChart from './SubjectDetailsPerformanceChart';
import SubjectDetailsGradeDistribution from './SubjectDetailsGradeDistribution';
import SubjectDetailsClasses from './SubjectDetailsClasses';
import SubjectDetailsTeachers from './SubjectDetailsTeachers';
import SubjectDetailsTopStudents from './SubjectDetailsTopStudents';
import { SUBJECT_DETAIL } from '../utils/constants';

const SESSIONS = [
  { value: 'all', label: 'All sessions' },
  { value: 's1',  label: '2026/2027' },
  { value: 's2',  label: '2025/2026' },
  { value: 's3',  label: '2024/2025' },
];

const TERMS = [
  { value: 'all', label: 'All terms' },
  { value: 't1',  label: 'First Term' },
  { value: 't2',  label: 'Second Term' },
  { value: 't3',  label: 'Third Term' },
];

export default function SubjectDetailsScreen() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const selectedSessionId = searchParams.get('session') || 'all';
  const selectedTermId    = searchParams.get('term')    || 'all';

  const updateQueryParams = (key: string, value: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (value === 'all') params.delete(key);
    else params.set(key, value);
    router.replace(`${pathname}?${params.toString()}`, { scroll: false });
  };

  const s = SUBJECT_DETAIL;

  return (
    <div className="min-h-full font-sans text-slate-800">
      <div className="space-y-4">
        <div className="rounded-xl border border-[#E6E9F0] bg-white p-5 shadow-[0_2px_12px_rgba(20,33,61,0.04)]">
          <SubjectDetailsHeader
            name={s.name}
            code={s.code}
            level={s.level}
            departmentName={s.departmentName}
            sessions={SESSIONS}
            selectedSessionId={selectedSessionId}
            onSessionChange={(v) => updateQueryParams('session', v)}
            terms={TERMS}
            selectedTermId={selectedTermId}
            onTermChange={(v) => updateQueryParams('term', v)}
          />
        </div>

        <SubjectDetailsSummary />

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          <SubjectDetailsPerformanceChart />
          <SubjectDetailsGradeDistribution />
        </div>

        {/* Teachers + Top performers — equal height row */}
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-3 lg:items-stretch">
          <div className="lg:col-span-2 flex">
            <SubjectDetailsTeachers />
          </div>
          <div className="flex">
            <SubjectDetailsTopStudents />
          </div>
        </div>

        <SubjectDetailsClasses />
      </div>
    </div>
  );
}