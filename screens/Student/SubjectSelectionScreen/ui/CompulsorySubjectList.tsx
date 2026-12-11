import { CheckCircle2, Lock } from 'lucide-react';

type Subject = { id: number; name: string; code?: string | null };

/** Step 1: every mandatory subject of the class. Nothing to choose; they are registered automatically. */
export default function CompulsorySubjectList({ subjects }: { subjects: Subject[] }) {
  return (
    <section className="rounded-xl border border-[#E6E9F0] bg-white shadow-[0_2px_12px_rgba(20,33,61,0.04)]">
      <div className="flex flex-wrap items-center gap-3 border-b border-[#F0F2F5] px-5 py-4">
        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-50 text-[13px] font-extrabold text-emerald-700">1</span>
        <div>
          <h2 className="text-[15px] font-bold text-[#14213D]">Compulsory subjects</h2>
          <p className="text-[12px] text-[#8A94A6]">Every student in this class takes these. They are registered for you.</p>
        </div>
        <span className="ml-auto inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-[11px] font-bold text-emerald-700"><Lock size={11} />{subjects.length} registered</span>
      </div>
      {subjects.length === 0 ? (
        <p className="p-5 text-[13px] text-[#8A94A6]">This class has no compulsory subjects.</p>
      ) : (
        <ul className="grid gap-3 p-5" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 210px), 1fr))' }}>
          {subjects.map((s) => (
            <li key={s.id} className="flex items-center gap-3 rounded-lg border border-emerald-100 bg-emerald-50/50 px-3.5 py-3">
              <CheckCircle2 size={17} className="shrink-0 text-emerald-600" />
              <div className="min-w-0">
                <p className="break-words text-[13px] font-semibold leading-4 text-[#14213D]">{s.name}</p>
                {s.code && <p className="mt-0.5 font-mono text-[10px] text-[#8A94A6]">{s.code}</p>}
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
