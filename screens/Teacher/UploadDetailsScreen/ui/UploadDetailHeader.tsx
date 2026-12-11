import { Download } from 'lucide-react';
import type { ResultSheetResponse } from '@/features/resultSheet/types';
import PageHeader, { secondaryButton } from '../../shared/ui/PageHeader';
import StatusBadge from '../../shared/ui/StatusBadge';
import { formatDate, termLabel } from '../../shared/utils/format';

interface UploadDetailHeaderProps {
  sheet?: ResultSheetResponse;
  exporting: boolean;
  onDownload: () => void;
}

export default function UploadDetailHeader({ sheet, exporting, onDownload }: UploadDetailHeaderProps) {
  const meta = [
    termLabel(sheet?.termName),
    sheet?.sessionLabel || 'Session',
    sheet?.submittedAt ? `Submitted ${formatDate(sheet.submittedAt)}` : 'Not submitted',
  ].join(' · ');

  return (
    <PageHeader
      back={{ href: '/teacher/results', label: 'Back to upload history' }}
      title={sheet ? `${sheet.subjectName || 'Result sheet'} · ${sheet.className || ''}` : 'Result sheet'}
      description={meta}
      badge={sheet ? <StatusBadge status={sheet.status} /> : null}
      actions={
        <button type="button" onClick={onDownload} disabled={!sheet || exporting} className={secondaryButton}>
          <Download size={14} aria-hidden="true" />
          {exporting ? 'Preparing…' : 'Download scores'}
        </button>
      }
    />
  );
}
