import Link from 'next/link';
import { ArrowRight, AlertCircle } from 'lucide-react';

const pendingTasks = [
  { id: 1, subject: 'Mathematics', class: 'SS2 A', progress: '5 / 38 marked', href: '/teacher/upload-result/1' },
  { id: 2, subject: 'Further Mathematics', class: 'SS2 A', progress: '0 / 12 marked', href: '/teacher/upload-result/2' },
];

export default function TeacherDashboardPending() {
  return (
    <div className="h-full rounded-xl border border-[#E6E9F0] bg-white p-5 shadow-[0_2px_12px_rgba(20,33,61,0.04)]">
      <div className="mb-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <AlertCircle size={16} className="text-[#F57F17]" />
          <h2 className="text-[14px] font-bold text-[#14213D]">Action Required</h2>
        </div>
        <Link href="/teacher/subjects" className="text-[11px] font-bold text-[#2F5BEA] hover:underline">
          View All Subjects
        </Link>
      </div>

      <div className="space-y-3">
        {pendingTasks.map((task) => (
          <div key={task.id} className="flex items-center justify-between rounded-lg border border-[#E6E9F0] bg-[#F8F9FA] p-4">
            <div>
              <p className="text-[13px] font-bold text-[#14213D]">{task.subject}</p>
              <p className="text-[11px] text-[#8A94A6]">{task.class} · {task.progress}</p>
            </div>
            <Link 
              href={task.href}
              className="flex items-center gap-1 rounded-md bg-white px-3 py-1.5 text-[11px] font-bold text-[#2F5BEA] shadow-sm border border-[#E6E9F0] transition hover:bg-slate-50"
            >
              Complete
              <ArrowRight size={12} />
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}