import { Loader2, Save } from 'lucide-react';
import { cardStyle } from '../utils/ui';

type Props = { dirty: boolean; isPending: boolean; onSave: () => void };

export default function ClassSubjectSetupActions({ dirty, isPending, onSave }: Props) {
  return (
    <div style={cardStyle} className="flex items-center justify-between gap-3 rounded-xl bg-white px-4 py-3 shadow-sm">
      <p className="text-[12px] font-medium text-[#5B6475]">{dirty ? <span className="text-[#B26A00]">You have unsaved changes.</span> : 'All changes saved.'}</p>
      <button type="button" disabled={!dirty || isPending} onClick={onSave} className="inline-flex items-center gap-2 rounded-lg bg-[#2F5BEA] px-5 py-2.5 text-[12px] font-bold text-white hover:bg-[#2549C4] disabled:cursor-not-allowed disabled:opacity-50">
        {isPending ? <Loader2 size={15} className="animate-spin" /> : <Save size={15} />}
        {isPending ? 'Saving…' : 'Save class subjects'}
      </button>
    </div>
  );
}
