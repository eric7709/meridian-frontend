import TeacherStudentBackLink from './TeacherStudentBackLink';
import TeacherStudentHeader from './TeacherStudentHeader';
import TeacherStudentSummary from './TeacherStudentSummary';
import TeacherPerformanceChart from './TeacherPerformanceChart';
import TeacherTermBreakdown from './TeacherTermBreakdown';
import TeacherTermHistory from './TeacherTermHistory';

export default function TeacherStudentDetailScreen() {
  return (
    <div className="min-h-full font-sans text-slate-800 pb-10">
      <div className="space-y-4">
        <div className="rounded-xl border border-[#E6E9F0] bg-white p-5 shadow-[0_2px_12px_rgba(20,33,61,0.04)]">
          <TeacherStudentHeader />
        </div>
        <TeacherStudentSummary />
        {/* Middle Grid: Chart & Breakdown */}
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          <TeacherPerformanceChart />
          <TeacherTermBreakdown />
        </div>

        {/* Bottom: Term History Table */}
        <TeacherTermHistory />

      </div>
    </div>
  );
}