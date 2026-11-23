'use client';

import { useRouter, usePathname, useSearchParams } from 'next/navigation';
import StudentResultsHeader from './StudentResultsHeader';
import StudentResultsTabs from './StudentResultsTabs';
import StudentResultsSummary from './StudentResultsSummary';
import StudentSubjectResultsTable from './StudentSubjectResultsTable';
import StudentAverageByTerm from './StudentAverageByTerm';
import StudentGradingScale from './StudentGradingScale';

export default function StudentResultsScreen() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  // Read current values from URL
  const currentSession = searchParams.get('session') || '2026/2027';
  const currentTerm = searchParams.get('term') || 'First Term';

  const updateQueryParams = (key: string, value: string) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set(key, value);
    router.replace(`${pathname}?${params.toString()}`, { scroll: false });
  };

  return (
    <div className="min-h-full font-sans text-slate-800">
      <div className="space-y-4">
        {/* Top Section: Wrapped in a white card with shadow */}
        <div className="rounded-2xl border border-[#E6E9F0] bg-white p-6 shadow-[0_4px_24px_rgba(20,33,61,0.04)]">
          <StudentResultsHeader 
            currentSession={currentSession}
            onSessionChange={(val) => updateQueryParams('session', val)}
          />
          <div className="mt-6">
            <StudentResultsTabs 
              currentTerm={currentTerm}
              onTermChange={(val) => updateQueryParams('term', val)}
            />
          </div>
          <div className="mt-6">
            <StudentResultsSummary />
          </div>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <StudentSubjectResultsTable />
          </div>
          <div className="space-y-4 flex flex-col">
            <StudentAverageByTerm />
            <StudentGradingScale />
          </div>
        </div>

      </div>
    </div>
  );
}