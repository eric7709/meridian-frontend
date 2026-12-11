import PageHeader from '../../shared/ui/PageHeader';
import SelectField from '../../shared/ui/SelectField';
import { termLabel } from '../../shared/utils/format';

interface Option {
  value: string;
  label: string;
}

interface StudentHeaderProps {
  name?: string;
  studentNo?: string;
  fallbackId: number;
  sessionLabel?: string;
  sessionId?: number;
  sessions: Option[];
  term: string;
  terms: string[];
  onChange: (key: 'sessionId' | 'term', value: string) => void;
}

export default function StudentHeader({
  name,
  studentNo,
  fallbackId,
  sessionLabel,
  sessionId,
  sessions,
  term,
  terms,
  onChange,
}: StudentHeaderProps) {
  return (
    <PageHeader
      back={{ href: '/teacher/students', label: 'Back to my students' }}
      title={name || 'Student results'}
      description={`${studentNo || `Student #${fallbackId}`} · ${sessionLabel || 'Academic session'}`}
      actions={
        <>
          <SelectField
            label="Academic session"
            value={sessionId ? String(sessionId) : ''}
            onChange={(v) => onChange('sessionId', v)}
          >
            <option value="">Current session</option>
            {sessions.map((s) => (
              <option key={s.value} value={s.value}>
                {s.label}
              </option>
            ))}
          </SelectField>
          <SelectField label="Term" value={term} onChange={(v) => onChange('term', v)}>
            <option value="">All terms</option>
            {terms.map((t) => (
              <option key={t} value={t}>
                {termLabel(t)}
              </option>
            ))}
          </SelectField>
        </>
      }
    />
  );
}

