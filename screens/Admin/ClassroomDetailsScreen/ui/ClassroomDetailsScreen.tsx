'use client';

import { useRouter, usePathname, useSearchParams } from 'next/navigation';
import ClassroomDetailsHeader from './ClassroomDetailsHeader';
import ClassroomDetailsSummary from './ClassroomDetailsSummary';
import ClassroomDetailsPerformanceChart from './ClassroomDetailsPerformanceChart';
import ClassroomDetailsSubjects from './ClassroomDetailsSubjects';
import ClassroomDetailsStudents from './ClassroomDetailsStudents';
import ClassroomDetailsTimetable from './ClassroomDetailsTimetable';
import { CLASSROOM_DETAIL } from '../utils/constants';

const SESSIONS = [
  { value: 'all', label: 'All sessions' },
  { value: 's1',  label: '2026/2027' },
  { value: 's2',  label: '2025/2026' },
  { value: 's3',  label: '2024/2025' },
];

export default function ClassroomDetailsScreen() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const selectedSessionId = searchParams.get('session') || 'all';

  const onSessionChange = (value: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (value === 'all') params.delete('session');
    else params.set('session', value);
    router.replace(`${pathname}?${params.toString()}`, { scroll: false });
  };

  const c = CLASSROOM_DETAIL;

  return (
    <div className="min-h-full font-sans text-slate-800">
      <div className="space-y-4">
        <div className="rounded-xl border border-[#E6E9F0] bg-white p-5 shadow-[0_2px_12px_rgba(20,33,61,0.04)]">
          <ClassroomDetailsHeader
            className={c.name}
            level={c.level}
            arm={c.arm}
            formTeacherName={c.formTeacherName}
            sessions={SESSIONS}
            selectedSessionId={selectedSessionId}
            onSessionChange={onSessionChange}
          />
        </div>

        <ClassroomDetailsSummary />

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          <ClassroomDetailsPerformanceChart />
          <ClassroomDetailsSubjects />
        </div>

        <ClassroomDetailsStudents />

        <ClassroomDetailsTimetable />
      </div>
    </div>
  );
}
