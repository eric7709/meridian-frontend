import { Award, BookOpen, TrendingUp } from 'lucide-react';
import StatCard from '../../shared/ui/StatCard';

interface StudentSummaryProps {
  average?: number;
  subjects: number;
  position?: number;
  classSize?: number;
}

export default function StudentSummary({ average, subjects, position, classSize }: StudentSummaryProps) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
      <StatCard
        title="Average"
        value={average == null ? '—' : `${Number(average).toFixed(1)}%`}
        hint="Across the selected terms"
        icon={TrendingUp}
        tone="blue"
      />
      <StatCard
        title="Subjects recorded"
        value={subjects}
        hint="With scores on file"
        icon={BookOpen}
        tone="purple"
      />
      <StatCard
        title="Class position"
        value={position ? `${position}${classSize ? ` / ${classSize}` : ''}` : '—'}
        hint={position ? 'Latest term shown' : 'Not ranked yet'}
        icon={Award}
        tone="emerald"
      />
    </div>
  );
}
