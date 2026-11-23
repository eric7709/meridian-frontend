const dummyHistory = [
  { term: '2026/27 · T1', ca: 34, exam: 52, total: 86, grade: 'A1', remark: 'Excellent' },
  { term: '2025/26 · T3', ca: 31, exam: 51, total: 82, grade: 'A1', remark: 'Excellent' },
  { term: '2025/26 · T2', ca: 30, exam: 46, total: 76, grade: 'A1', remark: 'Excellent' },
  { term: '2025/26 · T1', ca: 26, exam: 38, total: 64, grade: 'B2', remark: 'Very good' },
];

export default function SubjectTermHistory() {
  return (
    <div className="overflow-hidden rounded-xl border border-[#E6E9F0] bg-white shadow-sm">
      <div className="border-b border-[#E6E9F0] p-5">
        <h2 className="text-[14px] font-bold text-[#14213D]">Term history</h2>
      </div>
      
      <div className="overflow-x-auto">
        <table className="w-full text-left text-[13px] text-[#5B6475]">
          <thead className="bg-[#F8F9FA] text-[10px] font-bold uppercase tracking-wider text-[#8A94A6]">
            <tr>
              <th className="px-5 py-3">Term</th>
              <th className="px-3 py-3 text-center">CA (40)</th>
              <th className="px-3 py-3 text-center">EXAM (60)</th>
              <th className="px-3 py-3 text-center">Total</th>
              <th className="px-3 py-3 text-center">Grade</th>
              <th className="px-5 py-3 text-right">Remark</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#F0F2F5]">
            {dummyHistory.map((row, i) => (
              <tr key={i} className="transition hover:bg-slate-50/50">
                <td className="px-5 py-3 font-semibold text-[#14213D]">{row.term}</td>
                <td className="px-3 py-3 text-center">{row.ca}</td>
                <td className="px-3 py-3 text-center">{row.exam}</td>
                <td className="px-3 py-3 text-center font-bold text-[#14213D]">{row.total}</td>
                <td className="px-3 py-3 text-center">
                  <span className={`inline-flex items-center justify-center rounded px-2 py-0.5 text-[11px] font-bold ${
                    row.grade === 'A1' ? 'bg-[#E8F5E9] text-[#2E7D32]' : 'bg-[#E3F2FD] text-[#1565C0]'
                  }`}>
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