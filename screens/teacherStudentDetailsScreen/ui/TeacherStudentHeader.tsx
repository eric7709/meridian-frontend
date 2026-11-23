'use client';

import { useRouter, usePathname, useSearchParams } from 'next/navigation';
import { ChevronDown, Download } from 'lucide-react';

export default function TeacherStudentHeader() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  // Read active values from URL
  const activeSubject = searchParams.get('subject') || 'Mathematics';
  const activeSession = searchParams.get('session') || '2026/2027';

  const updateQueryParams = (key: string, value: string) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set(key, value);
    router.replace(`${pathname}?${params.toString()}`, { scroll: false });
  };

  return (
    <div className="flex flex-col gap-5">
      {/* Top Row: Student Info & Actions */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-[24px] font-extrabold tracking-tight text-[#14213D]">Chioma Okafor</h1>
          <p className="mt-0.5 text-[13px] text-[#5B6475]">
            SS2 A · STU/2026/014
          </p>
        </div>
        
        <div className="flex items-center gap-2.5">
          
          {/* Session Dropdown */}
          <div className="relative">
            <select 
              value={activeSession}
              onChange={(e) => updateQueryParams('session', e.target.value)}
              className="h-8 appearance-none rounded-lg border border-[#E6E9F0] bg-[#F8F9FA] pl-3 pr-8 text-[12px] font-semibold text-[#5B6475] outline-none cursor-pointer hover:bg-slate-100"
            >
              <option value="2026/2027">2026/2027</option>
              <option value="2025/2026">2025/2026</option>
            </select>
            <ChevronDown size={14} className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-[#8A94A6]" />
          </div>

          <button className="flex items-center gap-1.5 rounded-lg bg-[#2F5BEA] px-3.5 py-1.5 text-[13px] font-semibold text-white shadow-sm transition hover:bg-[#2348c5]">
            <Download size={14} />
            Download PDF
          </button>
        </div>
      </div>

      {/* Bottom Row: Subject Tabs */}
      <div className="flex items-center gap-2 border-b border-[#E6E9F0] pb-0">
        {['Mathematics', 'Further Mathematics'].map((subject) => {
          const isActive = activeSubject === subject;
          return (
            <button 
              key={subject}
              onClick={() => updateQueryParams('subject', subject)}
              className={`rounded-t-lg border-b-2 px-4 py-2 text-[13px] transition-colors ${
                isActive 
                  ? 'border-[#2F5BEA] font-bold text-[#2F5BEA]' 
                  : 'border-transparent font-medium text-[#8A94A6] hover:text-[#14213D]'
              }`}
            >
              {subject}
            </button>
          );
        })}
      </div>
    </div>
  );
}