import { UploadCloud, Plus } from 'lucide-react';
import Link from 'next/link';

export default function TeacherUploadsHeader() {
  return (
    <div className="rounded-xl border border-[#E6E9F0] bg-white p-5 shadow-[0_2px_12px_rgba(20,33,61,0.04)]">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        
        {/* Left Side: Title & Subtitle */}
        <div>
          <div className="flex items-center gap-3">
            <h1 className="text-[24px] font-extrabold tracking-tight text-[#14213D]">
              Results Upload History
            </h1>
            <span className="inline-flex items-center gap-1 rounded-full bg-[#F4F6FB] px-2.5 py-0.5 text-[11px] font-bold text-[#2F5BEA]">
              <UploadCloud size={12} />
              24 Uploads
            </span>
          </div>
          <p className="mt-1 text-[13px] text-[#5B6475]">
            Track the status of results you have submitted across all your subjects.
          </p>
        </div>

        {/* Right Side: Actions */}
        <div className="flex shrink-0 items-center gap-2.5">
          <Link 
            href="/teacher/subjects"
            className="flex items-center gap-1.5 rounded-lg bg-[#2F5BEA] px-3.5 py-1.5 text-[12px] font-semibold text-white shadow-sm transition hover:bg-[#2348c5]"
          >
            <Plus size={14} />
            New Result Entry
          </Link>
        </div>

      </div>
    </div>
  );
}