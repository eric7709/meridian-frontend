import { MessageSquareQuote } from 'lucide-react';

export default function StudentTeacherRemarks() {
  return (
    <div className="flex flex-col rounded-xl border border-[#E6E9F0] bg-white p-5 shadow-sm flex-1">
      <div className="mb-3 flex items-center gap-2">
        <MessageSquareQuote size={18} className="text-[#2F5BEA]" />
        <h2 className="font-bold text-[#14213D]">Form Teacher's Remark</h2>
      </div>
      
      <div className="flex-1 rounded-lg bg-[#F8F9FA] p-4 text-sm leading-relaxed text-[#5B6475] italic border border-[#E6E9F0]/50">
        "Chidi has shown remarkable improvement this term, particularly in the sciences. He is attentive in class and actively participates in group work. Keep up the excellent effort!"
      </div>
      
      <div className="mt-4 flex items-center justify-between border-t border-[#F0F2F5] pt-3">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#14213D] text-[10px] font-bold text-white">
            OA
          </div>
          <div className="flex flex-col">
            <span className="text-xs font-bold text-[#14213D]">Mr. O. Adeyemi</span>
            <span className="text-[10px] text-[#8A94A6]">Form Teacher</span>
          </div>
        </div>
        <span className="text-[11px] font-medium text-[#8A94A6]">Dec 15, 2026</span>
      </div>
    </div>
  );
}