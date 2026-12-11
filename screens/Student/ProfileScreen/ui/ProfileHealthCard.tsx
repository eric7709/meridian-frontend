import { HeartPulse } from 'lucide-react';
import type { StudentResponse } from '@/features/student/types';
import ProfileCard, { InfoRow } from './ProfileCard';

/** Hidden entirely when the school has recorded nothing, so it never shows an empty box. */
export default function ProfileHealthCard({ student }: { student: StudentResponse }) {
  if (!student.bloodGroup && !student.genotype && !student.medicalNotes) return null;
  return (
    <ProfileCard title="Health" icon={<HeartPulse size={15} />}>
      <div className="grid gap-x-6 gap-y-6" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 190px), 1fr))' }}>
        <InfoRow label="Blood group" value={student.bloodGroup} />
        <InfoRow label="Genotype" value={student.genotype} />
      </div>
      <div className="mt-6 border-t border-[#F0F2F5] pt-5">
        <InfoRow label="Allergies / medical notes" value={student.medicalNotes} />
      </div>
    </ProfileCard>
  );
}
