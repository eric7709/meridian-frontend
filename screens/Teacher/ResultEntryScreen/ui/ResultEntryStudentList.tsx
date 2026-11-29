import { Search } from 'lucide-react';

const students = [
  { initials: 'CO', name: 'Chioma Okafor', id: 'STU/2026/014', score: 86, grade: 'A1', color: 'bg-blue-100 text-blue-700' },
  { initials: 'TA', name: 'Tunde Adebayo', id: 'STU/2026/021', score: 68, grade: 'B2', color: 'bg-indigo-100 text-indigo-700' },
  { initials: 'AY', name: 'Amina Yusuf', id: 'STU/2026/033', score: 93, grade: 'A1', color: 'bg-purple-100 text-purple-700' },
  { initials: 'EO', name: 'Emeka Obi', id: 'STU/2026/040', score: 52, grade: 'C3', color: 'bg-amber-100 text-amber-700' },
  { initials: 'FB', name: 'Folake Bankole', id: 'STU/2026/047', score: 76, grade: 'A1', color: 'bg-teal-100 text-teal-700' },
  { initials: 'IN', name: 'Ifeanyi Nwa', id: 'STU/2026/052', status: 'Marking', color: 'bg-rose-100 text-rose-700', isActive: true },
  { initials: 'ZM', name: 'Zainab Musa', id: 'STU/2026/058', status: 'Not marked', color: 'bg-emerald-100 text-emerald-700' },
  { initials: 'DE', name: 'David Eze', id: 'STU/2026/063', status: 'Not marked', color: 'bg-blue-100 text-blue-700' },
  { initials: 'SO', name: 'Samuel Ojo', id: 'STU/2026/065', status: 'Not marked', color: 'bg-orange-100 text-orange-700' },
  { initials: 'BL', name: 'Blessing Lami', id: 'STU/2026/070', status: 'Not marked', color: 'bg-cyan-100 text-cyan-700' },
];

interface ResultEntryStudentListProps {
  onSelectStudent: (student: any) => void;
}

export default function ResultEntryStudentList({ onSelectStudent }: ResultEntryStudentListProps) {
  return (
    <div className="flex flex-col overflow-hidden rounded-xl border border-[#E6E9F0] bg-white shadow-[0_2px_12px_rgba(20,33,61,0.04)]">
      
      {/* Sticky Header Area */}
      <div className="border-b border-[#E6E9F0] p-4 space-y-3 shrink-0">
        <div className="relative flex w-full sm:max-w-md items-center">
          <Search size={14} className="absolute left-3 text-[#8A94A6]" />
          <input 
            type="text" 
            placeholder="Search by name or ID" 
            className="h-9 w-full rounded-lg border border-[#E6E9F0] bg-white pl-9 pr-4 text-[13px] text-[#14213D] outline-none transition-all placeholder:text-[#8A94A6] focus:border-[#2F5BEA] focus:ring-2 focus:ring-[#2F5BEA]/20"
          />
        </div>
        
        <div className="flex items-center gap-2">
          <button className="rounded-md bg-[#2F5BEA] px-3 py-1.5 text-[11px] font-bold text-white shadow-sm">All 38</button>
          <button className="rounded-md border border-[#E6E9F0] bg-white px-3 py-1.5 text-[11px] font-semibold text-[#5B6475] shadow-sm hover:bg-slate-50">Not marked 33</button>
          <button className="rounded-md border border-[#E6E9F0] bg-white px-3 py-1.5 text-[11px] font-semibold text-[#5B6475] shadow-sm hover:bg-slate-50">Marked 5</button>
        </div>
      </div>

      {/* Infinite Scroll List */}
      <div className="flex-1 overflow-y-auto max-h-[500px] divide-y divide-[#F0F2F5] p-2">
        {students.map((student, i) => (
          <div 
            key={i} 
            onClick={() => onSelectStudent(student)}
            className={`flex cursor-pointer items-center justify-between rounded-lg p-3 transition-colors ${
              student.isActive ? 'bg-[#F0F4FF] border border-[#2F5BEA]/20' : 'hover:bg-slate-50 border border-transparent'
            }`}
          >
            <div className="flex items-center gap-3">
              <div className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[11px] font-bold ${student.color}`}>
                {student.initials}
              </div>
              <div>
                <p className={`text-[13px] font-semibold ${student.isActive ? 'text-[#2F5BEA]' : 'text-[#14213D]'}`}>
                  {student.name}
                </p>
                <p className="text-[11px] text-[#8A94A6]">{student.id}</p>
              </div>
            </div>

            {student.score ? (
              <div className="flex items-center gap-2">
                <span className="text-[13px] font-bold text-[#14213D]">{student.score}</span>
                <span className={`inline-flex items-center justify-center rounded px-1.5 py-0.5 text-[10px] font-bold ${
                  student.grade === 'A1' ? 'bg-[#E8F5E9] text-[#2E7D32]' : 
                  student.grade === 'B2' ? 'bg-[#E3F2FD] text-[#1565C0]' : 
                  'bg-[#FFF8E1] text-[#F57F17]'
                }`}>
                  {student.grade}
                </span>
              </div>
            ) : (
              <span className={`text-[11px] font-medium ${student.isActive ? 'text-[#2F5BEA]' : 'text-[#8A94A6]'}`}>
                {student.status || 'Not marked'}
              </span>
            )}
          </div>
        ))}
      </div>

    </div>
  );
}