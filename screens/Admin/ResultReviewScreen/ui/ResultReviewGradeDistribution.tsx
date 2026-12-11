import type { ScoreRosterRow } from '@/features/resultSheet/types';
import { CARD, GRADES, gradeFor } from '../utils';

interface ResultReviewGradeDistributionProps {
  rows: ScoreRosterRow[];
  marked: number;
}

export default function ResultReviewGradeDistribution({ rows, marked }: ResultReviewGradeDistributionProps) {
  if (marked <= 0) return null;

  const distribution = GRADES.map((g) => ({
    ...g,
    count: rows.filter((r) => r.marked && gradeFor(r.total)?.grade === g.grade).length,
  }));

  return (
    <section className={`${CARD} p-5`}>
      <h2 className="text-[13px] font-bold text-[#14213D]">Grade distribution</h2>
      <div className="mt-5 flex h-3 w-full overflow-hidden rounded-full bg-[#F0F2F5]">
        {distribution
          .filter((g) => g.count > 0)
          .map((g) => (
            <div
              key={g.grade}
              className={g.bar}
              style={{ width: `${(g.count / marked) * 100}%` }}
              title={`${g.grade}: ${g.count}`}
            />
          ))}
      </div>
      <div className="mt-5 grid grid-cols-2 gap-x-8 gap-y-4 sm:grid-cols-3 lg:grid-cols-6">
        {distribution.map((g) => (
          <div key={g.grade} className="flex items-center gap-1.5 text-[11px] text-[#5B6475]">
            <span className={`rounded px-1.5 py-0.5 text-[10px] font-bold ${g.style}`}>{g.grade}</span>
            <span className="font-semibold text-[#14213D]">{g.count}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
