import { AlertCircle, ArrowRight } from 'lucide-react';
import Link from 'next/link';

const tasks = [
  { title: 'Approve Pending Results', count: 12, href: '/admin/results/pending', priority: 'high' },
  { title: 'Review New Staff Applications', count: 4, href: '/admin/staff/applications', priority: 'medium' },
  { title: 'Update Fee Structure for 2026/27', count: null, href: '/admin/settings/fees', priority: 'low' },
];

export default function AdminPendingTasks() {
  return (
    <div className="rounded-xl border border-[#E6E9F0] bg-white p-5 shadow-[0_2px_12px_rgba(20,33,61,0.04)]">
      <h2 className="mb-4 text-[14px] font-bold text-[#14213D]">Action Required</h2>
      
      <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
        {tasks.map((task, i) => (
          <Link 
            key={i} 
            href={task.href}
            className="group flex flex-col justify-between rounded-lg border border-[#E6E9F0] bg-[#F8F9FA] p-4 transition-colors hover:bg-white hover:shadow-sm"
          >
            <div className="flex items-start justify-between gap-2">
              <p className="text-[13px] font-semibold text-[#14213D] group-hover:text-[#2F5BEA] transition-colors">{task.title}</p>
              {task.count && (
                <span className={`inline-flex shrink-0 items-center justify-center rounded-full px-2 py-0.5 text-[10px] font-bold ${
                  task.priority === 'high' ? 'bg-[#FFEBEE] text-[#C62828]' : 'bg-[#FFF8E1] text-[#F57F17]'
                }`}>
                  {task.count}
                </span>
              )}
            </div>
            <div className="mt-3 flex items-center justify-between">
              <span className={`flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider ${
                task.priority === 'high' ? 'text-[#C62828]' : 
                task.priority === 'medium' ? 'text-[#F57F17]' : 
                'text-[#8A94A6]'
              }`}>
                {task.priority === 'high' && <AlertCircle size={10} />}
                {task.priority} Priority
              </span>
              <ArrowRight size={14} className="text-[#8A94A6] transition-transform group-hover:translate-x-1 group-hover:text-[#2F5BEA]" />
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}