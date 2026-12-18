import { LineChart } from 'lucide-react';
import type { StudentTermResult } from '@/features/student/types';
import ProfileCard from './ProfileCard';
import { ordinal, titleCase } from './profileUtils';

const tone = (value: number) => (value >= 70 ? '#16A34A' : value >= 50 ? '#2F5BEA' : '#D97706');

/** Real term averages from published results, each with its class position. */
export default function ProfileTermAverages({ terms, sessionLabel, loading, failed }: { terms: StudentTermResult[]; sessionLabel?: string; loading: boolean; failed: boolean }) {
  return (
    <ProfileCard title="Term averages" icon={<LineChart size={15} />} action={sessionLabel ? <span className="text-[11px] font-semibold text-[#8A94A6]">{sessionLabel}</span> : undefined}>
      {loading ? (
        <div className="space-y-4">{[0, 1, 2].map((i) => <div key={i} className="h-8 animate-pulse rounded bg-[#F0F2F5]" />)}</div>
      ) : failed ? (
        <p className="text-[12px] text-red-600">Unable to load academic performance.</p>
      ) : terms.length === 0 ? (
        <p className="text-[13px] text-[#8A94A6]">No results have been published for you yet.</p>
      ) : (
        <div className="space-y-4">
          {terms.map((t, i) => {
            const value = Math.max(0, Math.min(100, Number(t.average ?? 0)));
            return (
              <div key={`${t.term}-${i}`}>
                <div className="mb-1.5 flex items-center justify-between gap-2">
                  <span className="text-[12px] font-semibold text-[#14213D]">{titleCase(t.term)} term</span>
                  <span className="flex items-center gap-2 text-[12px]">
                    {t.classPosition ? <span className="rounded-full bg-[#F8F9FA] px-2 py-0.5 text-[10px] font-bold text-[#5B6475]">{ordinal(t.classPosition)}{t.classSize ? ` of ${t.classSize}` : ''}</span> : null}
                    <b className="text-[#14213D]">{t.average == null ? '—' : `${value.toFixed(1)}%`}</b>
                  </span>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-[#F0F2F5]">
                  <div className="h-full rounded-full transition-all duration-700" style={{ width: `${value}%`, background: tone(value) }} />
                </div>
              </div>
            );
          })}
        </div>
      )}
    </ProfileCard>
  );
}
