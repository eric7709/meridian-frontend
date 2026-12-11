import { Mail, Phone, Users } from 'lucide-react';
import type { Guardian, StudentResponse } from '@/features/student/types';
import ProfileCard from './ProfileCard';
import { initials, titleCase } from './profileUtils';

/** Falls back to the single guardian name on older records that have no guardian list. */
const listFor = (student: StudentResponse): Guardian[] => {
  if (student.guardians?.length) return student.guardians;
  return student.guardianName ? [{ title: 'GUARDIAN', fullName: student.guardianName, phone: student.guardianPhone }] : [];
};

export default function ProfileGuardiansCard({ student }: { student: StudentResponse }) {
  const guardians = listFor(student);
  return (
    <ProfileCard title="Parents / guardians" icon={<Users size={15} />}>
      {guardians.length === 0 ? (
        <p className="text-[13px] text-[#8A94A6]">No parent or guardian is on record. Contact the school office to add one.</p>
      ) : (
        <ul className="grid gap-3" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 260px), 1fr))" }}>
          {guardians.map((g, index) => (
            <li key={g.id ?? index} className="flex min-w-0 items-start gap-3 rounded-xl border border-[#E6E9F0] bg-[#FCFCFD] p-4">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#EEF2FF] text-[12px] font-bold text-[#2F5BEA]">{initials(g.fullName)}</span>
              <div className="min-w-0">
                <span className="inline-flex rounded-full bg-[#F0F4FF] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#2F5BEA]">{titleCase(g.title) || 'Guardian'}</span>
                <p className="mt-1 break-words text-[13px] font-bold text-[#14213D]">{g.fullName}</p>
                {g.phone && <a href={`tel:${g.phone}`} className="mt-1 flex items-center gap-1.5 text-[12px] text-[#5B6475] hover:text-[#2F5BEA]"><Phone size={11} />{g.phone}</a>}
                {g.email && <a href={`mailto:${g.email}`} className="mt-0.5 flex items-center gap-1.5 truncate text-[12px] text-[#5B6475] hover:text-[#2F5BEA]"><Mail size={11} />{g.email}</a>}
              </div>
            </li>
          ))}
        </ul>
      )}
    </ProfileCard>
  );
}
