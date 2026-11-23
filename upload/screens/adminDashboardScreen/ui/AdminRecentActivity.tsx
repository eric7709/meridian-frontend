const activities = [
  { id: 1, title: 'New Student Enrolled', desc: 'Sarah Johnson joined SS1 A', time: '10 mins ago', type: 'student' },
  { id: 2, title: 'Results Approved', desc: 'Mathematics SS2 A by Mr. Adeyemi', time: '2 hours ago', type: 'result' },
  { id: 3, title: 'Fees Payment', desc: '₦150,000 received from Tunde Adebayo', time: '5 hours ago', type: 'fee' },
  { id: 4, title: 'Staff Leave Request', desc: 'Mrs. Belo requested 3 days off', time: '1 day ago', type: 'staff' },
];

export default function AdminRecentActivity() {
  return (
    <div className="flex h-full flex-col rounded-xl border border-[#E6E9F0] bg-white p-5 shadow-[0_2px_12px_rgba(20,33,61,0.04)]">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-[14px] font-bold text-[#14213D]">Recent Activity</h2>
        <button className="text-[11px] font-bold text-[#2F5BEA] hover:underline">View All</button>
      </div>

      <div className="flex-1 space-y-4">
        {activities.map((activity, i) => (
          <div key={activity.id} className="relative flex gap-3">
            {/* Timeline Line */}
            {i !== activities.length - 1 && (
              <div className="absolute left-3 top-8 h-full w-px bg-[#E6E9F0]" />
            )}
            
            {/* Timeline Dot */}
            <div className={`relative z-10 mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 border-white ring-1 ring-[#E6E9F0] ${
              activity.type === 'student' ? 'bg-blue-100 text-blue-600' :
              activity.type === 'result' ? 'bg-emerald-100 text-emerald-600' :
              activity.type === 'fee' ? 'bg-amber-100 text-amber-600' :
              'bg-purple-100 text-purple-600'
            }`}>
              <div className="h-1.5 w-1.5 rounded-full bg-current" />
            </div>

            {/* Content */}
            <div className="pb-4">
              <p className="text-[12px] font-bold text-[#14213D]">{activity.title}</p>
              <p className="text-[11px] text-[#5B6475] mt-0.5">{activity.desc}</p>
              <p className="text-[10px] font-medium text-[#8A94A6] mt-1">{activity.time}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}