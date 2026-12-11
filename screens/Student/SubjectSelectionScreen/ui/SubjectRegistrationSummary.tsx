import { ClipboardCheck, Send } from 'lucide-react';

type Subject = { id: number; name: string };
type Group = { id?: number; name: string; requiredSelections: number; subjects: Subject[] };

interface Props {
  compulsory: Subject[];
  groups: Group[];
  selectedIds: number[];
  submitted: boolean;
  isValid: boolean;
  isPending: boolean;
  onRegister: () => void;
}

/** Live "what I am registering" panel. Stays in view while the student scrolls through the groups. */
export default function SubjectRegistrationSummary({ compulsory, groups, selectedIds, submitted, isValid, isPending, onRegister }: Props) {
  const chosen = groups.flatMap((g) => g.subjects.filter((s) => selectedIds.includes(s.id)));
  const required = groups.reduce((sum, g) => sum + g.requiredSelections, 0);
  const total = compulsory.length + chosen.length;
  const remaining = Math.max(0, required - chosen.length);
  const percent = required === 0 ? 100 : Math.round((chosen.length / required) * 100);

  return (
    <aside className="rounded-xl border border-[#E6E9F0] bg-white shadow-[0_2px_12px_rgba(20,33,61,0.04)]" style={{ position: 'sticky', top: 16 }}>
      <div className="flex items-center gap-2 border-b border-[#F0F2F5] px-5 py-4">
        <ClipboardCheck size={16} className="text-[#2F5BEA]" />
        <h2 className="text-[14px] font-bold text-[#14213D]">{submitted ? 'Registered subjects' : 'Your registration'}</h2>
        <span className="ml-auto rounded-full bg-[#F0F4FF] px-2.5 py-0.5 text-[11px] font-bold text-[#2F5BEA]">{total} total</span>
      </div>
      <div className="space-y-4 p-5">
        {!submitted && required > 0 && (
          <div>
            <div className="mb-1.5 flex items-center justify-between text-[11px] font-semibold text-[#5B6475]">
              <span>Optional subjects chosen</span><span>{chosen.length} of {required}</span>
            </div>
            <div className="h-2 w-full overflow-hidden rounded-full bg-[#F0F2F5]">
              <div className="h-full rounded-full bg-[#2F5BEA] transition-all duration-500" style={{ width: `${percent}%` }} />
            </div>
          </div>
        )}
        <div>
          <p className="mb-2 text-[10px] font-bold uppercase tracking-wider text-[#8A94A6]">Compulsory ({compulsory.length})</p>
          <ul className="space-y-1.5">{compulsory.map((s) => <li key={s.id} className="text-[12px] text-[#14213D]">{s.name}</li>)}</ul>
        </div>
        {groups.length > 0 && (
          <div>
            <p className="mb-2 text-[10px] font-bold uppercase tracking-wider text-[#8A94A6]">Optional ({chosen.length})</p>
            {chosen.length === 0 ? <p className="text-[12px] text-[#A0A8B6]">Nothing chosen yet.</p> : (
              <ul className="space-y-1.5">{chosen.map((s) => <li key={s.id} className="text-[12px] font-semibold text-[#2F5BEA]">{s.name}</li>)}</ul>
            )}
          </div>
        )}
        {!submitted && (
          <div className="border-t border-[#F0F2F5] pt-4">
            <button type="button" onClick={onRegister} disabled={!isValid || isPending} className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-lg bg-[#2F5BEA] text-[12px] font-bold text-white transition hover:bg-[#2348c5] disabled:cursor-not-allowed disabled:opacity-50">
              <Send size={14} />{isPending ? 'Registering…' : 'Register subjects'}
            </button>
            <p className="mt-2 text-center text-[11px] text-[#8A94A6]">
              {isValid ? 'After you register, your choices are final.' : `Choose ${remaining} more optional subject${remaining === 1 ? '' : 's'} to continue.`}
            </p>
          </div>
        )}
      </div>
    </aside>
  );
}
