import Link from 'next/link';
import { BookOpen } from 'lucide-react';
import type { StudentSubjectScore } from '@/features/student/types';
import ProfileCard from './ProfileCard';

const gradeTone = (grade?: string) => {
  const g = (grade ?? '').toUpperCase();
  if (g.startsWith('A')) return 'bg-emerald-50 text-emerald-700';
  if (g.startsWith('B')) return 'bg-blue-50 text-blue-700';
  if (g.startsWith('C')) return 'bg-amber-50 text-amber-700';
  return 'bg-slate-100 text-slate-600';
};

/** The student's strongest subjects this term, best first. */
export default function ProfileSubjectsCard({ subjects }: { subjects: StudentSubjectScore[] }) {
  if (!subjects.length) return null;
  const top = [...subjects].sort((a, b) => Number(b.total ?? 0) - Number(a.total ?? 0)).slice(0, 5);
  return (
    <ProfileCard title="Top subjects" icon={<BookOpen size={15} />} action={<Link href="/student/results" className="text-[11px] font-bold text-[#2F5BEA] hover:underline">All results</Link>}>
      <ul className="space-y-3">
        {top.map((s) => (
          <li key={s.subjectId ?? s.subjectName} className="flex items-center justify-between gap-3">
            <span className="truncate text-[13px] font-semibold text-[#14213D]">{s.subjectName}</span>
            <span className="flex shrink-0 items-center gap-2">
              <span className="text-[12px] font-bold text-[#14213D]">{s.total == null ? '—' : Number(s.total).toFixed(0)}</span>
              {s.grade && <span className={`rounded-md px-2 py-0.5 text-[11px] font-bold ${gradeTone(s.grade)}`}>{s.grade}</span>}
            </span>
          </li>
        ))}
      </ul>
    </ProfileCard>
  );
}
