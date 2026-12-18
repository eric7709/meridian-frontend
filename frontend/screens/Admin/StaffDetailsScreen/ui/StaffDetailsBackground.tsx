'use client';

import type { StaffResponse } from '@/features/staff/types';

/** Origin and residence details of a staff member. */
export default function StaffDetailsBackground({ staff }: { staff: StaffResponse }) {
  const groups: { heading: string; rows: [string, string | undefined][] }[] = [
    {
      heading: 'Origin',
      rows: [
        ['Nationality', staff.nationality],
        ['State of origin', staff.stateOfOrigin],
        ['LGA of origin', staff.lgaOfOrigin],
        ['Hometown', staff.hometown],
        ['Place of birth', staff.placeOfBirth],
        ['Religion', staff.religion],
      ],
    },
    {
      heading: 'Residence',
      rows: [
        ['State of residence', staff.residentialState],
        ['LGA of residence', staff.residentialLga],
        ['City / town', staff.residentialCity],
        ['Residential address', staff.homeAddress],
      ],
    },
  ];

  return (
    <div className="rounded-xl border border-[#E6E9F0] bg-white p-5 shadow-[0_2px_12px_rgba(20,33,61,0.04)]">
      <h2 className="mb-4 text-[14px] font-bold text-[#14213D]">Address &amp; background</h2>
      <div className="space-y-5">
        {groups.map((group) => (
          <div key={group.heading}>
            <p className="mb-2 text-[10px] font-bold uppercase tracking-wider text-[#2F5BEA]">{group.heading}</p>
            <dl className="space-y-2">
              {group.rows.map(([title, value]) => (
                <div key={title} className="rounded-xl border border-slate-100 bg-slate-50/80 p-3">
                  <dt className="text-[10px] font-bold uppercase tracking-wider text-slate-400">{title}</dt>
                  <dd className="mt-0.5 break-words text-[13px] font-semibold text-slate-800">{value || 'Not provided'}</dd>
                </div>
              ))}
            </dl>
          </div>
        ))}
      </div>
    </div>
  );
}
