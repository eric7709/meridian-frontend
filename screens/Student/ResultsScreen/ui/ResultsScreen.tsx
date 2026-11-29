'use client';

import { useRouter, usePathname, useSearchParams } from 'next/navigation';
import ResultsHeader from './ResultsHeader';
import ResultsTabs from './ResultsTabs';
import ResultsSummary from './ResultsSummary';
import SubjectResultsTable from './SubjectResultsTable';
import AverageByTerm from './AverageByTerm';
import GradingScale from './GradingScale';

export default function ResultsScreen() {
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
          <ResultsHeader 
            currentSession={currentSession}
            onSessionChange={(val) => updateQueryParams('session', val)}
          />
          <div className="mt-6">
            <ResultsTabs 
              currentTerm={currentTerm}
              onTermChange={(val) => updateQueryParams('term', val)}
            />
          </div>
          <div className="mt-6">
            <ResultsSummary />
          </div>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <SubjectResultsTable />
          </div>
          <div className="space-y-4 flex flex-col">
            <AverageByTerm />
            <GradingScale />
          </div>
        </div>

      </div>
    </div>
  );
}