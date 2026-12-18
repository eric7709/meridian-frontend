import { User } from 'lucide-react';
import type { StudentResponse } from '@/features/student/types';
import ProfileCard from './ProfileCard';
import { formatDate, titleCase } from './profileUtils';

export default function ProfilePersonalCard({ student }: { student: StudentResponse }) {
  return (
    <ProfileCard title="Personal information" icon={<User size={15} />}>
      <dl className="divide-y divide-[#F0F2F5]">
        {[
          ['Gender', titleCase(student.gender)],
          ['Date of birth', student.dob ? formatDate(student.dob) : ''],
          ['Phone', student.phone],
          ['Nationality', student.nationality],
          ['State of origin', student.stateOfOrigin],
          ['Local govt. area', student.lgaOfOrigin],
          ['Hometown', student.hometown],
          ['Place of birth', student.placeOfBirth],
          ['Religion', student.religion],
          ['Previous school', student.previousSchool],
          ['State of residence', student.residentialState],
          ['LGA of residence', student.residentialLga],
          ['City / town of residence', student.residentialCity],
          ['Home address', student.homeAddress],
        ].map(([label, value]) => (
          <div key={label} className="flex flex-col gap-1 py-4 first:pt-0 last:pb-0 sm:flex-row sm:justify-between sm:gap-6">
            <dt className="text-[12px] text-[#8A94A6]">{label}</dt>
            <dd className={`break-words text-[13px] sm:text-right ${value ? 'font-semibold text-[#14213D]' : 'text-[#AAB2C0]'}`}>{value || 'Not provided'}</dd>
          </div>
        ))}
      </dl>
    </ProfileCard>
  );
}
