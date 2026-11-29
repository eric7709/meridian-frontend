'use client';

import { useState } from 'react';
import { X, ArrowUpCircle, Loader2 } from 'lucide-react';
import SearchableSelect from '@/shared/ui/SearchableSelect';
import { CLASSES, SESSIONS } from '../utils/constants';

interface StudentPlacementPromoteModalProps { onClose: () => void; }

export default function StudentPlacementPromoteModal({ onClose }: StudentPlacementPromoteModalProps) {
  const [fromSessionId, setFromSessionId] = useState('2');
  const [toSessionId, setToSessionId] = useState('1');
  const [fromClassId, setFromClassId] = useState('');
  const [toClassId, setToClassId] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handlePromote = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!fromSessionId || !toSessionId || !fromClassId || !toClassId) { alert('Please fill in all fields.'); return; }
    if (fromSessionId === toSessionId && fromClassId === toClassId) { alert('Source and target must differ.'); return; }
    setIsSubmitting(true);
    try {
      const payload = { fromSessionId: Number(fromSessionId), toSessionId: Number(toSessionId), fromClassId: Number(fromClassId), toClassId: Number(toClassId), studentIds: [] };
      console.log('Promoting students:', payload);
      await new Promise((r) => setTimeout(r, 800));
      alert('Promotion submitted! (backend integration pending)');
      onClose();
    } finally { setIsSubmitting(false); }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
      <div className="absolute inset-0 bg-[#14213D]/40 backdrop-blur-sm transition-opacity" onClick={onClose} />
      <div className="relative w-full max-w-md overflow-visible rounded-2xl bg-white shadow-2xl animate-in fade-in zoom-in-95 duration-200">
        <div className="flex items-center justify-between rounded-t-2xl border-b border-[#E6E9F0] bg-[#F8F9FA] p-5">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#F0F4FF] text-[#2F5BEA]"><ArrowUpCircle size={16} /></div>
            <div>
              <h3 className="text-[16px] font-bold text-[#14213D]">Promote Students</h3>
              <p className="text-[12px] text-[#8A94A6]">Move an entire class forward to a new session.</p>
            </div>
          </div>
          <button onClick={onClose} className="rounded-full p-2 text-[#8A94A6] transition-colors hover:bg-[#E6E9F0] hover:text-[#14213D]"><X size={18} /></button>
        </div>

        <form onSubmit={handlePromote} className="space-y-4 p-6">
          <div className="rounded-lg border border-[#E6E9F0] bg-[#F8F9FA] p-3">
            <p className="text-[10px] font-bold uppercase tracking-wider text-[#8A94A6]">From</p>
          </div>
          <SearchableSelect label="From Session" options={SESSIONS} value={fromSessionId} onChange={setFromSessionId} placeholder="Select..." searchPlaceholder="Search..." required />
          <SearchableSelect label="From Class" options={CLASSES} value={fromClassId} onChange={setFromClassId} placeholder="Select..." searchPlaceholder="Search..." required />

          <div className="rounded-lg border border-[#E6E9F0] bg-[#F8F9FA] p-3">
            <p className="text-[10px] font-bold uppercase tracking-wider text-[#8A94A6]">To</p>
          </div>
          <SearchableSelect label="To Session" options={SESSIONS} value={toSessionId} onChange={setToSessionId} placeholder="Select..." searchPlaceholder="Search..." required />
          <SearchableSelect label="To Class" options={CLASSES} value={toClassId} onChange={setToClassId} placeholder="Select..." searchPlaceholder="Search..." required />
        </form>

        <div className="flex items-center justify-end gap-2 rounded-b-2xl border-t border-[#E6E9F0] bg-[#F8F9FA] p-4">
          <button onClick={onClose} type="button" disabled={isSubmitting} className="rounded-lg border border-[#E6E9F0] bg-white px-4 py-2 text-[12px] font-semibold text-[#5B6475] shadow-sm transition hover:bg-slate-50 disabled:opacity-50">Cancel</button>
          <button onClick={handlePromote} type="button" disabled={isSubmitting} className="flex items-center gap-1.5 rounded-lg bg-[#2F5BEA] px-4 py-2 text-[12px] font-bold text-white shadow-sm transition hover:bg-[#2348c5] disabled:opacity-60">
            {isSubmitting ? (<><Loader2 size={14} className="animate-spin" />Promoting...</>) : (<><ArrowUpCircle size={14} />Promote</>)}
          </button>
        </div>
      </div>
    </div>
  );
}
