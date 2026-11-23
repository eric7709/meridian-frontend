export default function StudentResultsSummary() {
  const stats = [
    { title: "Average", value: "77.7%", sub: "Across 7 subjects" },
    { title: "Position in class", value: "3rd", sub: "Out of 38 students" },
    { title: "Subjects passed", value: "7 / 7", sub: "No failed subjects" },
    { title: "Best subject", value: "Biology", sub: "91 · A1" },
  ];

  return (
    <div className="grid grid-cols-1 divide-y divide-[#E6E9F0] rounded-lg border border-[#E6E9F0] bg-[#F8F9FA] md:grid-cols-2 lg:grid-cols-4 lg:divide-x lg:divide-y-0">
      {stats.map((stat, index) => (
        <div key={index} className="p-3.5">
          <p className="text-[12px] font-medium text-[#5B6475]">{stat.title}</p>
          <p className="mt-0.5 text-xl font-extrabold text-[#14213D]">{stat.value}</p>
          <p className="mt-0.5 text-[11px] text-[#8A94A6]">{stat.sub}</p>
        </div>
      ))}
    </div>
  );
}