const dummyScores = [
  { name: 'Amina Yusuf', id: 'STU/2026/033', ca: 36, exam: 57, total: 93, grade: 'A1', remark: 'Excellent' },
  { name: 'Chioma Okafor', id: 'STU/2026/014', ca: 34, exam: 52, total: 86, grade: 'A1', remark: 'Excellent' },
  { name: 'Folake Bankole', id: 'STU/2026/047', ca: 30, exam: 46, total: 76, grade: 'A1', remark: 'Excellent' },
  { name: 'Tunde Adebayo', id: 'STU/2026/021', ca: 28, exam: 40, total: 68, grade: 'B2', remark: 'Very good' },
  { name: 'Ifeanyi Nwa', id: 'STU/2026/052', ca: 25, exam: 39, total: 64, grade: 'B2', remark: 'Very good' },
  { name: 'Emeka Obi', id: 'STU/2026/040', ca: 22, exam: 30, total: 52, grade: 'C3', remark: 'Good' },
  { name: 'John Doe', id: 'STU/2026/099', ca: 18, exam: 24, total: 42, grade: 'E5', remark: 'Fair' },
];

const getGradeColor = (grade: string) => {
  switch (grade) {
    case 'A1': return 'bg-[#E8F5E9] text-[#2E7D32]';
    case 'B2': return 'bg-[#E3F2FD] text-[#1565C0]';
    case 'C3': return 'bg-[#FFF8E1] text-[#F57F17]';
    case 'E5': return 'bg-[#FFEBEE] text-[#C62828]';
    default: return 'bg-slate-100 text-slate-600';
  }
};

export default function AdminResultReviewTable() {
  return (
    <div>
      <div className="border-b border-[#E6E9F0] p-4 bg-[#F8F9FA] flex justify-between items-center">
        <h2 className="text-[14px] font-bold text-[#14213D]">Submitted Scores</h2>
        <span className="text-[11px] text-[#8A94A6] font-medium">Read-only view</span>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-[13px] text-[#5B6475]">
          <thead className="border-b border-[#E6E9F0] bg-white text-[10px] font-bold uppercase tracking-wider text-[#8A94A6]">
            <tr>
              <th className="px-5 py-3">Student Name</th>
              <th className="px-3 py-3">Student ID</th>
              <th className="px-3 py-3 text-center">CA (40)</th>
              <th className="px-3 py-3 text-center">Exam (60)</th>
              <th className="px-3 py-3 text-center">Total</th>
              <th className="px-3 py-3 text-center">Grade</th>
              <th className="px-5 py-3 text-right">Remark</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#F0F2F5]">
            {dummyScores.map((row, i) => (
              <tr key={i} className="transition hover:bg-slate-50/50">
                <td className="px-5 py-3 font-semibold text-[#14213D]">{row.name}</td>
                <td className="px-3 py-3 text-[12px]">{row.id}</td>
                <td className="px-3 py-3 text-center">{row.ca}</td>
                <td className="px-3 py-3 text-center">{row.exam}</td>
                <td className="px-3 py-3 text-center font-bold text-[#14213D]">{row.total}</td>
                <td className="px-3 py-3 text-center">
                  <span className={`inline-flex items-center justify-center rounded px-2 py-0.5 text-[11px] font-bold ${getGradeColor(row.grade)}`}>
                    {row.grade}
                  </span>
                </td>
                <td className="px-5 py-3 text-right text-[12px] font-medium">{row.remark}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}