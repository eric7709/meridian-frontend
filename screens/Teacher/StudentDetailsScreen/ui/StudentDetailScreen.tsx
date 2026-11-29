import StudentBackLink from './StudentBackLink';
import StudentHeader from './StudentHeader';
import StudentSummary from './StudentSummary';
import PerformanceChart from './PerformanceChart';
import TermBreakdown from './TermBreakdown';
import TermHistory from './TermHistory';

export default function StudentDetailScreen() {
  return (
    <div className="min-h-full font-sans text-slate-800 pb-10">
      <div className="space-y-4">
        <div className="rounded-xl border border-[#E6E9F0] bg-white p-5 shadow-[0_2px_12px_rgba(20,33,61,0.04)]">
          <StudentHeader />
        </div>
        <StudentSummary />
        {/* Middle Grid: Chart & Breakdown */}
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          <PerformanceChart />
          <TermBreakdown />
        </div>

        {/* Bottom: Term History Table */}
        <TermHistory />

      </div>
    </div>
  );
}