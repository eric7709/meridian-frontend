import Link from 'next/link';
import { ArrowRight, ChevronRight } from 'lucide-react';

const recentResults = [
  { subject: 'Mathematics', ca: 34, exam: 52, total: 86, grade: 'A1', teacher: 'Mr. Adeyemi' },
  { subject: 'English Language', ca: 30, exam: 48, total: 78, grade: 'A1', teacher: 'Mrs. Belo' },
  { subject: 'Physics', ca: 28, exam: 41, total: 69, grade: 'B2', teacher: 'Mr. Eze' },
  { subject: 'Biology', ca: 36, exam: 55, total: 91, grade: 'A1', teacher: 'Mrs. Okoro' },
];

const getGradeColor = (grade: string) => {
  switch (grade) {
    case 'A1': return 'bg-[#E8F5E9] text-[#2E7D32]';
    case 'B2': return 'bg-[#E3F2FD] text-[#1565C0]';
    case 'C3': return 'bg-[#FFF8E1] text-[#F57F17]';
    default: return 'bg-slate-100 text-slate-600';
  }
};

export default function StudentDashboardRecentResults() {
  return (
    <div className="h-full rounded-xl border border-[#E6E9F0] bg-white shadow-[0_2px_12px_rgba(20,33,61,0.04)] overflow-hidden">
      <div className="flex items-center justify-between border-b border-[#E6E9F0] p-5">
        <div>
          <h2 className="text-[14px] font-bold text-[#14213D]">Recent Results</h2>
          <p className="text-[11px] text-[#8A94A6]">First Term · 2026/27</p>
        </div>
        <Link href="/student/results" className="flex items-center gap-1 text-[11px] font-bold text-[#2F5BEA] hover:underline">
          View All
          <ArrowRight size={12} />
        </Link>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-[13px] text-[#5B6475]">
          <thead className="bg-[#F8F9FA] text-[10px] font-bold uppercase tracking-wider text-[#8A94A6]">
            <tr>
              <th className="px-5 py-2.5">Subject</th>
              <th className="px-3 py-2.5 text-center">CA</th>
              <th className="px-3 py-2.5 text-center">Exam</th>
              <th className="px-3 py-2.5 text-center">Total</th>
              <th className="px-5 py-2.5 text-center">Grade</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#F0F2F5]">
            {recentResults.map((row, i) => (
              <tr key={i} className="transition hover:bg-slate-50/50">
                <td className="px-5 py-3">
                  <div className="font-semibold text-[#14213D]">{row.subject}</div>
                  <div className="text-[10px] text-[#8A94A6]">{row.teacher}</div>
                </td>
                <td className="px-3 py-3 text-center">{row.ca}</td>
                <td className="px-3 py-3 text-center">{row.exam}</td>
                <td className="px-3 py-3 text-center font-bold text-[#14213D]">{row.total}</td>
                <td className="px-5 py-3 text-center">
                  <span className={`inline-flex items-center justify-center rounded px-2 py-0.5 text-[11px] font-bold ${getGradeColor(row.grade)}`}>
                    {row.grade}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}