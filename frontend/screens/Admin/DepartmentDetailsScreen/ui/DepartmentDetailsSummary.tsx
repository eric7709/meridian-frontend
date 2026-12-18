'use client';

interface Props {
  staffCount: number;
  subjectCount: number;
  headName?: string;
}

export default function DepartmentDetailsSummary({ staffCount, subjectCount, headName }: Props) {
  const stats = [
    { title: 'Staff members', value: String(staffCount), sub: 'Assigned to this department' },
    { title: 'Subjects offered', value: String(subjectCount), sub: 'Linked to this department' },
    { title: 'Head of department', value: headName ?? '—', sub: headName ? 'Currently assigned' : 'Not assigned', small: true },
  ];

  return (
    <div className="grid grid-cols-1 divide-y divide-[#E6E9F0] rounded-xl border border-[#E6E9F0] bg-white shadow-sm md:grid-cols-3 md:divide-x md:divide-y-0">
      {stats.map((stat) => (
        <div key={stat.title} className="p-4">
          <p className="text-[11px] font-medium text-[#5B6475]">{stat.title}</p>
          <p className={`mt-1 font-bold text-[#14213D] ${stat.small ? 'truncate text-[16px]' : 'text-xl'}`}>{stat.value}</p>
          <p className="mt-0.5 text-[11px] text-[#8A94A6]">{stat.sub}</p>
        </div>
      ))}
    </div>
  );
}
