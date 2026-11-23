const schedule = [
  { time: '08:00 - 09:30', subject: 'Mathematics', class: 'SS2 A', room: 'Room 12', isActive: true },
  { time: '10:00 - 11:30', subject: 'Further Maths', class: 'SS2 A', room: 'Room 12', isActive: false },
  { time: '12:00 - 13:30', subject: 'Mathematics', class: 'SS2 B', room: 'Room 14', isActive: false },
  { time: '14:00 - 15:30', subject: 'Physics', class: 'SS1 A', room: 'Lab 2', isActive: false },
];

export default function TeacherDashboardSchedule() {
  return (
    <div className="h-full rounded-xl border border-[#E6E9F0] bg-white p-5 shadow-[0_2px_12px_rgba(20,33,61,0.04)]">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-[14px] font-bold text-[#14213D]">Today's Schedule</h2>
        <span className="text-[11px] font-semibold text-[#2F5BEA] bg-[#F4F6FB] px-2 py-0.5 rounded">Monday</span>
      </div>

      <div className="space-y-4">
        {schedule.map((item, i) => (
          <div key={i} className="relative flex gap-3">
            {/* Timeline */}
            {i !== schedule.length - 1 && (
              <div className="absolute left-[5px] top-6 h-full w-px bg-[#E6E9F0]" />
            )}
            <div className={`relative z-10 mt-1.5 h-3 w-3 shrink-0 rounded-full border-2 border-white ring-2 ${
              item.isActive ? 'bg-[#2F5BEA] ring-[#2F5BEA]/20' : 'bg-[#E6E9F0] ring-[#E6E9F0]/50'
            }`} />

            <div className={`pb-2 ${item.isActive ? 'opacity-100' : 'opacity-60'}`}>
              <p className="text-[11px] font-bold text-[#2F5BEA]">{item.time}</p>
              <p className="text-[13px] font-semibold text-[#14213D]">{item.subject}</p>
              <p className="text-[11px] text-[#8A94A6]">{item.class} · {item.room}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}