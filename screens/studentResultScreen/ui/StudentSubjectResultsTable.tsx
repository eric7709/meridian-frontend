const dummyResults = [
  { subject: 'Mathematics', teacher: 'Mr. Adeyemi', ca: 34, exam: 52, total: 86, grade: 'A1', remark: 'Excellent' },
  { subject: 'English Language', teacher: 'Mrs. Belo', ca: 30, exam: 48, total: 78, grade: 'A1', remark: 'Excellent' },
  { subject: 'Physics', teacher: 'Mr. Eze', ca: 28, exam: 41, total: 69, grade: 'B2', remark: 'Very good' },
  { subject: 'Chemistry', teacher: 'Ms. Nwosu', ca: 31, exam: 45, total: 76, grade: 'A1', remark: 'Excellent' },
  { subject: 'Biology', teacher: 'Mrs. Okoro', ca: 36, exam: 55, total: 91, grade: 'A1', remark: 'Excellent' },
  { subject: 'Economics', teacher: 'Mr. Ibrahim', ca: 25, exam: 36, total: 61, grade: 'B2', remark: 'Very good' },
  { subject: 'Civic Education', teacher: 'Mrs. Balogun', ca: 33, exam: 50, total: 83, grade: 'A1', remark: 'Excellent' },
];

// Helper to get correct grade colors
const getGradeStyles = (grade: string) => {
  switch (grade) {
    case 'A1': return 'bg-[#E8F5E9] text-[#2E7D32]';
    case 'B2': return 'bg-[#E3F2FD] text-[#1565C0]';
    case 'C3': return 'bg-[#FFF8E1] text-[#F57F17]';
    case 'D4': return 'bg-[#FFF3E0] text-[#E65100]';
    case 'E5': return 'bg-[#FFEBEE] text-[#C62828]';
    case 'F9': return 'bg-[#FFCDD2] text-[#B71C1C]';
    default: return 'bg-slate-100 text-slate-600';
  }
};

export default function StudentSubjectResultsTable() {
  return (
    <div className="rounded-2xl border border-[#E6E9F0] bg-white shadow-[0_4px_24px_rgba(20,33,61,0.04)] overflow-hidden">
      
      {/* Header Section */}
      <div className="flex items-center justify-between border-b border-[#E6E9F0] px-6 py-5">
        <div>
          <h2 className="text-[15px] font-bold text-[#14213D]">Results</h2>
          <p className="mt-0.5 text-[12px] text-[#8A94A6]">Detailed breakdown of your performance</p>
        </div>
        <span className="rounded-full bg-[#F4F6FB] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#2F5BEA]">
          First Term · 2026/27
        </span>
      </div>
      
      {/* Table Section */}
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-[#5B6475]">
          <thead className="border-b border-[#E6E9F0] bg-[#F8F9FA]">
            <tr>
              <th className="px-6 py-3 text-[11px] font-bold uppercase tracking-wider text-[#8A94A6]">Subject</th>
              <th className="px-4 py-3 text-center text-[11px] font-bold uppercase tracking-wider text-[#8A94A6]">CA <span className="text-[9px]">(40)</span></th>
              <th className="px-4 py-3 text-center text-[11px] font-bold uppercase tracking-wider text-[#8A94A6]">Exam <span className="text-[9px]">(60)</span></th>
              <th className="px-4 py-3 text-center text-[11px] font-bold uppercase tracking-wider text-[#8A94A6]">Total</th>
              <th className="px-4 py-3 text-center text-[11px] font-bold uppercase tracking-wider text-[#8A94A6]">Grade</th>
              <th className="px-6 py-3 text-right text-[11px] font-bold uppercase tracking-wider text-[#8A94A6]">Remark</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#F0F2F5]">
            {dummyResults.map((row, i) => (
              <tr key={i} className="group transition-colors hover:bg-[#F8F9FA]">
                <td className="px-6 py-4">
                  <div className="font-bold text-[#14213D]">{row.subject}</div>
                  <div className="text-[11px] font-medium text-[#8A94A6]">{row.teacher}</div>
                </td>
                <td className="px-4 py-4 text-center font-medium">{row.ca}</td>
                <td className="px-4 py-4 text-center font-medium">{row.exam}</td>
                <td className="px-4 py-4 text-center">
                  <span className="text-[15px] font-extrabold text-[#14213D]">{row.total}</span>
                </td>
                <td className="px-4 py-4 text-center">
                  <span className={`inline-flex h-7 w-8 items-center justify-center rounded-md text-[11px] font-extrabold tracking-wide ${getGradeStyles(row.grade)}`}>
                    {row.grade}
                  </span>
                </td>
                <td className="px-6 py-4 text-right">
                  <span className={`text-[12px] font-semibold ${
                    row.remark === 'Excellent' ? 'text-[#2E7D32]' : 'text-[#5B6475]'
                  }`}>
                    {row.remark}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}