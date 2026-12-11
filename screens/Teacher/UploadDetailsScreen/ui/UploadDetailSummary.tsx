import { CheckCircle2, TrendingDown, TrendingUp, Users } from 'lucide-react';
import type { ScoreRoster } from '@/features/resultSheet/types';
import StatCard from '../../shared/ui/StatCard';

export default function UploadDetailSummary({ scores, loading }: { scores?: ScoreRoster; loading: boolean }) {
  const average = scores?.average == null ? '—' : Number(scores.average).toFixed(1);
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      <StatCard loading={loading} title="Students" value={scores?.total ?? '—'} icon={Users} tone="blue" />
      <StatCard
        loading={loading}
        title="Marked"
        value={scores?.marked ?? '—'}
        hint={scores?.notMarked ? `${scores.notMarked} not marked` : 'All students marked'}
        icon={CheckCircle2}
        tone="emerald"
      />
      <StatCard loading={loading} title="Class average" value={average} hint="Out of 100" icon={TrendingUp} tone="purple" />
      <StatCard
        loading={loading}
        title="Highest / lowest"
        value={`${scores?.highest ?? '—'} / ${scores?.lowest ?? '—'}`}
        icon={TrendingDown}
        tone="amber"
      />
    </div>
  );
}
