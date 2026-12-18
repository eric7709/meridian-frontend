import Link from 'next/link';
import { Plus, UploadCloud } from 'lucide-react';
import PageHeader, { CountBadge, primaryButton } from '../../shared/ui/PageHeader';

export default function UploadsHeader({ total }: { total?: number }) {
  return (
    <PageHeader
      title="Results upload history"
      description="Track the status of results you have submitted across all your subjects."
      badge={
        total === undefined ? null : (
          <CountBadge icon={<UploadCloud size={12} aria-hidden="true" />}>
            {total} {total === 1 ? 'sheet' : 'sheets'}
          </CountBadge>
        )
      }
      actions={
        <Link href="/teacher/subjects" className={primaryButton}>
          <Plus size={14} aria-hidden="true" />
          New result entry
        </Link>
      }
    />
  );
}
