export default function ProfileDetails() {
  const details = [
    { label: 'FULL NAME', value: 'Chioma Okafor' },
    { label: 'STUDENT ID', value: 'STU/2026/014' },
    { label: 'CLASS', value: 'SS2 A' },
    { label: 'DATE OF BIRTH', value: '14 May 2009' },
    { label: 'EMAIL', value: 'chioma.okafor@student.meridian.edu.ng' },
    { label: 'PHONE', value: '+234 812 345 6789' },
    { label: 'GUARDIAN', value: 'Mrs. Ngozi Okafor' },
    { label: 'GUARDIAN PHONE', value: '+234 803 987 6543' },
  ];

  return (
    <div className="rounded-xl border border-[#E6E9F0] bg-white p-5 shadow-[0_2px_12px_rgba(20,33,61,0.04)]">
      <h2 className="mb-4 text-[14px] font-bold text-[#14213D]">Personal details</h2>
      
      <div className="grid grid-cols-1 gap-y-4 sm:grid-cols-2 sm:gap-x-6">
        {details.map((item, index) => (
          <div key={index} className="flex flex-col">
            <span className="mb-0.5 text-[10px] font-bold uppercase tracking-wider text-[#8A94A6]">
              {item.label}
            </span>
            <span className="text-[13px] font-medium text-[#14213D]">
              {item.value || <span className="text-[#8A94A6] italic">Not provided</span>}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}