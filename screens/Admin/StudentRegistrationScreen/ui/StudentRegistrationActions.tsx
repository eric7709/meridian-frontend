'use client';

import { Save, ArrowLeft, Loader2 } from 'lucide-react';

interface StudentRegistrationActionsProps {
  isSubmitting: boolean;
  onCancel: () => void;
  onSubmit: () => void;
  isEditing?: boolean;
}

export default function StudentRegistrationActions({ isSubmitting, onCancel, onSubmit, isEditing = false }: StudentRegistrationActionsProps) {
  return (
    <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
      <button type="button" onClick={onCancel} disabled={isSubmitting} className="flex items-center justify-center gap-1.5 rounded-lg border border-[#E6E9F0] bg-white px-4 py-2 text-[12px] font-semibold text-[#5B6475] shadow-sm transition hover:bg-slate-50 disabled:opacity-50">
        <ArrowLeft size={14} />
        Cancel
      </button>
      <button type="button" onClick={onSubmit} disabled={isSubmitting} className="flex items-center justify-center gap-1.5 rounded-lg bg-[#2F5BEA] px-4 py-2 text-[12px] font-bold text-white shadow-sm transition hover:bg-[#2348c5] disabled:opacity-60">
        {isSubmitting ? (<><Loader2 size={14} className="animate-spin" />{isEditing ? 'Saving...' : 'Registering...'}</>) : (<><Save size={14} />{isEditing ? 'Save Changes' : 'Register Student'}</>)}
      </button>
    </div>
  );
}
