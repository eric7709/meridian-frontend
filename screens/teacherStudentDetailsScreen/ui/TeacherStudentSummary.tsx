export default function TeacherStudentSummary() {
  const stats = [
    { title: "Current total", value: "86 / 100", sub: "A1 · Excellent" },
    { title: "Average across terms", value: "77.0", sub: "4 terms recorded" },
    { title: "Highest term", value: "86", sub: "2026/27 · First Term" },
    { title: "Change vs last term", value: "+4", sub: "Up from 82", highlight: true },
  ];

  return (
    <div className="grid grid-cols-1 divide-y divide-[#E6E9F0] rounded-xl border border-[#E6E9F0] bg-white shadow-sm md:grid-cols-2 lg:grid-cols-4 lg:divide-x lg:divide-y-0">
      {stats.map((stat, index) => (
        <div key={index} className="p-4">
          <p className="text-[11px] font-medium text-[#5B6475]">{stat.title}</p>
          <p className="mt-1 text-xl font-bold text-[#14213D]">{stat.value}</p>
          <p className={`mt-0.5 text-[11px] ${stat.highlight ? 'font-semibold text-[#2F5BEA]' : 'text-[#8A94A6]'}`}>
            {stat.sub}
          </p>
        </div>
      ))}
    </div>
  );
}