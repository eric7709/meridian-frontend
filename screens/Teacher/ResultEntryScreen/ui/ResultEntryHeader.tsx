import { FileUp, Send, Upload } from 'lucide-react';
import PageHeader, { primaryButton, secondaryButton } from '../../shared/ui/PageHeader';
import StatusBadge from '../../shared/ui/StatusBadge';

interface ResultEntryHeaderProps {
  subject: string;
  className: string;
  meta: string;
  status?: string;
  file: File | null;
  onFileChange: (file: File | null) => void;
  onUpload: () => void;
  onSubmit: () => void;
  uploading: boolean;
  submitting: boolean;
  canUpload: boolean;
  canSubmit: boolean;
}

export default function ResultEntryHeader({
  subject,
  className,
  meta,
  status,
  file,
  onFileChange,
  onUpload,
  onSubmit,
  uploading,
  submitting,
  canUpload,
  canSubmit,
}: ResultEntryHeaderProps) {
  return (
    <PageHeader
      back={{ href: '/teacher/subjects', label: 'Back to my subjects' }}
      title={`${subject} · ${className}`}
      description={meta}
      badge={status ? <StatusBadge status={status} /> : null}
      actions={
        <>
          <label className={`${secondaryButton} cursor-pointer`}>
            <FileUp size={14} aria-hidden="true" />
            <span className="max-w-40 truncate">{file ? file.name : 'Choose score file'}</span>
            <input
              type="file"
              accept=".csv,.xlsx,.xls"
              className="sr-only"
              onChange={(e) => onFileChange(e.target.files?.[0] ?? null)}
            />
          </label>
          <button type="button" onClick={onUpload} disabled={!canUpload || !file || uploading} className={secondaryButton}>
            <Upload size={14} aria-hidden="true" />
            {uploading ? 'Uploading…' : 'Upload scores'}
          </button>
          <button type="button" onClick={onSubmit} disabled={!canSubmit || submitting} className={primaryButton}>
            <Send size={14} aria-hidden="true" />
            {submitting ? 'Submitting…' : 'Submit results'}
          </button>
        </>
      }
    />
  );
}
