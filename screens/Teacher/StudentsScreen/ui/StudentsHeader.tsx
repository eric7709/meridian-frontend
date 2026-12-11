import { Users } from 'lucide-react';
import PageHeader, { CountBadge } from '../../shared/ui/PageHeader';

export default function StudentsHeader({ total = 0 }: { total?: number }) {
  return (
    <PageHeader
      title="My students"
      description="Students enrolled in the subjects you teach."
      badge={
        <CountBadge icon={<Users size={12} aria-hidden="true" />}>
          {total} {total === 1 ? 'student' : 'students'}
        </CountBadge>
      }
    />
  );
}
