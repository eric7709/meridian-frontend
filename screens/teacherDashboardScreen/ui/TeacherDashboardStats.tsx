import { BookOpen, Users, FileText, CheckCircle2 } from 'lucide-react';

export default function TeacherDashboardStats() {
  const stats = [
    { 
      title: "Subjects Taught", 
      value: "3", 
      sub: "Mathematics, Further Maths, Physics", 
      icon: BookOpen, 
      iconBg: "bg-blue-50 text-blue-600" 
    },
    { 
      title: "Total Students", 
      value: "112", 
      sub: "Across all your classes", 
      icon: Users, 
      iconBg: "bg-purple-50 text-purple-600" 
    },
    { 
      title: "Pending Results", 
      value: "2", 
      sub: "Requires your attention", 
      icon: FileText, 
      iconBg: "bg-amber-50 text-amber-600",
      alert: true 
    },
    { 
      title: "Submitted Results", 
      value: "5", 
      sub: "Approved by Admin", 
      icon: CheckCircle2, 
      iconBg: "bg-emerald-50 text-emerald-600" 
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
          <p className={`mt-2 text-2xl font-extrabold ${stat.alert ? 'text-[#F57F17]' : 'text-[#14213D]'}`}>
            {stat.value}
          </p>
          <p className="mt-1 text-[11px] font-medium text-[#8A94A6]">{stat.sub}</p>
        </div>
      ))}
    </div>
  );
}