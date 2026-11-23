import { Award, BookOpen, TrendingUp, CalendarCheck } from 'lucide-react';

export default function StudentDashboardStats() {
  const stats = [
    { 
      title: "Current Average", 
      value: "77.7%", 
      sub: "First Term · 2026/27", 
      icon: TrendingUp, 
      iconBg: "bg-blue-50 text-blue-600" 
    },
    { 
      title: "Class Position", 
      value: "3rd", 
      sub: "Out of 38 students", 
      icon: Award, 
      iconBg: "bg-purple-50 text-purple-600" 
    },
    { 
      title: "Subjects Offered", 
      value: "7", 
      sub: "All subjects passed", 
      icon: BookOpen, 
      iconBg: "bg-emerald-50 text-emerald-600" 
    },
    { 
      title: "Attendance", 
      value: "98%", 
      sub: "This term", 
      icon: CalendarCheck, 
      iconBg: "bg-amber-50 text-amber-600" 
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {stats.map((stat, index) => (
        <div key={index} className="rounded-xl border border-[#E6E9F0] bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <p className="text-[12px] font-medium text-[#5B6475]">{stat.title}</p>
            <div className={`flex h-8 w-8 items-center justify-center rounded-lg ${stat.iconBg}`}>
              <stat.icon size={16} />
            </div>
          </div>
          <p className="mt-2 text-2xl font-extrabold text-[#14213D]">{stat.value}</p>
          <p className="mt-1 text-[11px] font-medium text-[#8A94A6]">{stat.sub}</p>
        </div>
      ))}
    </div>
  );
}