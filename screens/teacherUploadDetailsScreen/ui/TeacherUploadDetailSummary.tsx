export default function TeacherUploadDetailSummary() {
  const stats = [
    { title: "Students Uploaded", value: "38 / 38", sub: "100% completion" },
    { title: "Class Average", value: "74.2%", sub: "B2 Grade" },
    { title: "Highest Score", value: "93", sub: "Amina Yusuf" },
    { title: "Lowest Score", value: "42", sub: "John Doe" },
  ];

  return (
    <div className="grid grid-cols-1 divide-y divide-[#E6E9F0] rounded-xl border border-[#E6E9F0] bg-white shadow-sm md:grid-cols-2 lg:grid-cols-4 lg:divide-x lg:divide-y-0">
      {stats.map((stat, index) => (
        <div key={index} className="p-4">
          <p className="text-[11px] font-medium text-[#5B6475]">{stat.title}</p>
          <p className="mt-1 text-xl font-bold text-[#14213D]">{stat.value}</p>
          <p className="mt-0.5 text-[11px] text-[#8A94A6]">{stat.sub}</p>
        </div>
      ))}
    </div>
  );
}