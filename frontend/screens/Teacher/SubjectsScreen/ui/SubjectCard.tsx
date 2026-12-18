import Link from 'next/link';
import { ArrowRight, Users, Calendar } from 'lucide-react';
import type { TeacherSubject } from '../utils/subjectTypes';

interface SubjectCardProps {
  subject: TeacherSubject;
}

// Utility to generate a consistent accent color based on the subject name
const getAccentColor = (name: string) => {
  const colors = [
    'bg-blue-50 text-blue-600',
    'bg-emerald-50 text-emerald-600',
    'bg-purple-50 text-purple-600',
    'bg-amber-50 text-amber-600',
    'bg-rose-50 text-rose-600',
    'bg-indigo-50 text-indigo-600',
  ];
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash);
  }
  return colors[Math.abs(hash) % colors.length];
};

export default function SubjectCard({ subject }: SubjectCardProps) {
  const accentColor = getAccentColor(subject.subject);
  const initial = subject.subject.charAt(0).toUpperCase();

  return (
    <Link
      href={`/teacher/upload-result/${subject.id}`}
      className="group flex flex-col rounded-xl border border-[#E6E9F0] bg-white p-4 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-[#2F5BEA]/30 hover:shadow-[0_4px_16px_rgba(20,33,61,0.06)] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#2F5BEA]/30"
    >
      {/* Top Section: Icon & Title */}
      <div className="flex items-start gap-3">
        {/* Subject Initial Badge */}
        <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-base font-bold ${accentColor}`}>
          {initial}
        </div>
        
        <div className="flex-1 pt-0.5">
          <h2 className="text-base font-bold leading-tight text-[#14213D] group-hover:text-[#2F5BEA] transition-colors line-clamp-1">
            {subject.subject}
          </h2>
          <span className="mt-1 inline-block rounded bg-[#F4F5F7] px-1.5 py-0.5 text-[10px] font-semibold text-[#5B6475]">
            {subject.className}
          </span>
        </div>
      </div>

      {/* Middle Section: Metadata Tags */}
      <div className="mt-3 flex flex-wrap gap-1.5">
        <div className="flex items-center gap-1 rounded-md bg-[#F8F9FA] px-2 py-1 text-[11px] font-medium text-[#5B6475]">
          <Users size={12} className="text-[#8E9BB3]" />
          {subject.studentCount} {subject.studentCount === 1 ? 'student' : 'students'}
        </div>
        <div className="flex items-center gap-1 rounded-md bg-[#F8F9FA] px-2 py-1 text-[11px] font-medium text-[#5B6475]">
          <Calendar size={12} className="text-[#8E9BB3]" />
          {subject.term || 'Current session'}
        </div>
      </div>

      {/* Bottom Section: Call to Action */}
      <div className="mt-4 flex items-center justify-between border-t border-[#F0F2F5] pt-3">
        <span className="text-[13px] font-bold text-[#2F5BEA] group-hover:underline decoration-2 underline-offset-2">
          Submit results
        </span>
        <div className="flex h-7 w-7 items-center justify-center rounded-full bg-[#F4F6FB] text-[#2F5BEA] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:bg-[#2F5BEA] group-hover:text-white">
          <ArrowRight size={14} aria-hidden="true" />
        </div>
      </div>
    </Link>
  );
}