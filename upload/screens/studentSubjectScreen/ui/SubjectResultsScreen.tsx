import SubjectResultsBackLink from './SubjectResultsBackLink';
import SubjectResultsHeader from './SubjectResultsHeader';
import SubjectResultsSummary from './SubjectResultsSummary';
import SubjectPerformanceChart from './SubjectPerformanceChart';
import SubjectTermBreakdown from './SubjectTermBreakdown';
import SubjectTermHistory from './SubjectTermHistory';

export default function SubjectResultsScreen() {
  return (
    <div className="min-h-full font-sans text-slate-800">
      <div className="space-y-4">
        
        {/* Back Link (Sits directly on the background) */}
        <SubjectResultsBackLink />

        {/* Header Section (Now a separate white card with shadow) */}
        <div className="rounded-xl border border-[#E6E9F0] bg-white p-5 shadow-[0_2px_12px_rgba(20,33,61,0.04)]">
          <SubjectResultsHeader />
        </div>

        {/* Summary Cards */}
        <SubjectResultsSummary />

        {/* Middle Grid: Chart & Breakdown */}
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          <SubjectPerformanceChart />
          <SubjectTermBreakdown />
        </div>
        {/* Bottom: Term History Table */}
        <SubjectTermHistory />
      </div>
    </div>
  );
}