'use client';

import { X, Check } from 'lucide-react';

interface ResultEntryModalProps {
  student: any;
  onClose: () => void;
}

export default function ResultEntryModal({ student, onClose }: ResultEntryModalProps) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
      
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-[#14213D]/40 backdrop-blur-sm transition-opacity" 
        onClick={onClose}
      />

      {/* Modal Content */}
      <div className="relative w-full max-w-md overflow-hidden rounded-2xl bg-white shadow-2xl animate-in fade-in zoom-in-95 duration-200">
        
        {/* Modal Header */}
        <div className="flex items-center justify-between border-b border-[#E6E9F0] p-5 bg-[#F8F9FA]">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#E0E7FF] text-[13px] font-bold text-[#3730A3]">
              {student.initials}
            </div>
            <div>
              <h3 className="text-[15px] font-bold text-[#14213D]">{student.name}</h3>
              <p className="text-[12px] text-[#8A94A6]">{student.id}</p>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="rounded-full p-2 text-[#8A94A6] transition-colors hover:bg-[#E6E9F0] hover:text-[#14213D]"
          >
            <X size={18} />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6">
          <div className="grid grid-cols-2 gap-4 mb-5">
            <div>
              <label className="mb-1.5 block text-[12px] font-bold text-[#14213D]">CA Score (Max 40)</label>
              <input 
                type="number" 
                placeholder="0"
                className="h-11 w-full rounded-lg border border-[#E6E9F0] bg-white px-3 text-[16px] font-bold text-[#14213D] outline-none transition-all placeholder:text-[#C9D1E3] focus:border-[#2F5BEA] focus:ring-2 focus:ring-[#2F5BEA]/20"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-[12px] font-bold text-[#14213D]">Exam Score (Max 60)</label>
              <input 
                type="number" 
                placeholder="0"
                className="h-11 w-full rounded-lg border border-[#E6E9F0] bg-white px-3 text-[16px] font-bold text-[#14213D] outline-none transition-all placeholder:text-[#C9D1E3] focus:border-[#2F5BEA] focus:ring-2 focus:ring-[#2F5BEA]/20"
              />
            </div>
          </div>

          {/* Quick Preview Box */}
          <div className="flex items-center justify-between rounded-xl border border-[#E6E9F0] bg-[#F8F9FA] p-4">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-wider text-[#8A94A6]">Total</p>
              <p className="text-2xl font-extrabold text-[#14213D]">0 <span className="text-[13px] font-medium text-[#8A94A6]">/ 100</span></p>
            </div>
            <div className="text-right">
              <span className="inline-flex items-center justify-center rounded-md bg-[#E6E9F0] px-2.5 py-1 text-[12px] font-bold text-[#8A94A6]">--</span>
              <p className="mt-1 text-[11px] font-semibold text-[#5B6475]">Pending</p>
            </div>
          </div>
        </div>

        {/* Modal Footer / Actions */}
        <div className="flex items-center gap-2 border-t border-[#E6E9F0] p-4 bg-[#F8F9FA]">
          <button 
            onClick={onClose}
            className="flex-1 rounded-lg border border-[#E6E9F0] bg-white py-2.5 text-[13px] font-bold text-[#5B6475] shadow-sm transition hover:bg-slate-50"
          >
            Cancel
          </button>
          <button className="flex-1 flex items-center justify-center gap-1.5 rounded-lg bg-[#2F5BEA] py-2.5 text-[13px] font-bold text-white shadow-sm transition hover:bg-[#2348c5]">
            <Check size={16} />
            Save & Next
          </button>
        </div>

      </div>
    </div>
  );
}