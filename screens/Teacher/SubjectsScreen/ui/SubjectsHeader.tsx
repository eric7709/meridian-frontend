import { CalendarDays } from 'lucide-react';
import PageHeader from '../../shared/ui/PageHeader';

export default function SubjectsHeader({ session }: { session: string }) {
  return (
    <PageHeader
      title="My subjects"
      description="Select a subject to enter or update student scores."
      actions={
        <div className="flex items-center gap-2.5 rounded-lg border border-[#E6E9F0] bg-[#F8F9FA] px-3 py-1.5">
          <div className="flex h-7 w-7 items-center justify-center rounded-md bg-white text-[#2F5BEA] shadow-sm">
            <CalendarDays size={14} aria-hidden="true" />
          </div>
          <div className="flex flex-col">
            <span className="text-[10px] font-bold text-[#8E9BB3]">Active session</span>
            <span className="text-[13px] font-bold text-[#14213D]">{session}</span>
          </div>
        </div>
      }
    />
  );
}
