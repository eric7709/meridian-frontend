import { Users, GraduationCap, Shield, CreditCard, TrendingUp, TrendingDown } from 'lucide-react';

export default function AdminDashboardStats() {
  const stats = [
    { 
      title: "Total Students", 
      value: "1,248", 
      trend: "+12 this term", 
      trendUp: true, 
      icon: GraduationCap, 
      iconBg: "bg-blue-50 text-blue-600" 
    },
    { 
      title: "Total Staff", 
      value: "86", 
      trend: "2 on leave", 
      trendUp: false, 
      icon: Shield, 
      iconBg: "bg-purple-50 text-purple-600" 
    },
    { 
      title: "Fees Collected", 
      value: "₦142.5M", 
      trend: "82% of target", 
      trendUp: true, 
      icon: CreditCard, 
      iconBg: "bg-emerald-50 text-emerald-600" 
    },
    { 
      title: "Active Classes", 
      value: "36", 
      trend: "All teachers assigned", 
      trendUp: true, 
      icon: Users, 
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
          <div className="mt-2 flex items-center gap-1">
            {stat.trendUp ? (
              <TrendingUp size={12} className="text-[#2E7D32]" />
            ) : (
              <TrendingDown size={12} className="text-[#C62828]" />
            )}
            <p className={`text-[11px] font-semibold ${stat.trendUp ? 'text-[#2E7D32]' : 'text-[#C62828]'}`}>
              {stat.trend}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}