import { LifeBuoy } from 'lucide-react';

interface HelpHeaderProps {
  role: 'student' | 'teacher' | 'admin';
}

export default function HelpHeader({ role }: HelpHeaderProps) {
  const subtitle = 
    role === 'teacher' ? 'Find answers to common questions about managing subjects and submitting results.' :
    role === 'admin' ? 'Find answers about system configurations, staff management, and result approvals.' :
    'Find answers to your questions or get in touch with the school administration.';

  return (
    <div className="rounded-xl border border-[#E6E9F0] bg-white p-5 shadow-[0_2px_12px_rgba(20,33,61,0.04)]">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        
        <div className="flex items-center gap-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#EEF2FF] text-[#2F5BEA]">
            <LifeBuoy size={24} />
          </div>
          <div>
            <h1 className="text-[24px] font-extrabold tracking-tight text-[#14213D]">
              Help & Support
            </h1>
            <p className="mt-1 text-[13px] text-[#5B6475]">
              {subtitle}
            </p>
          </div>
        </div>

      </div>
    </div>
  );
}