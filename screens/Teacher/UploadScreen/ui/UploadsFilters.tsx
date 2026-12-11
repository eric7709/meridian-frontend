import SearchField from '../../shared/ui/SearchField';
import SelectField from '../../shared/ui/SelectField';

interface UploadsFiltersProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  statusFilter: string;
  onStatusChange: (value: string) => void;
  sessionFilter: string;
  onSessionChange: (value: string) => void;
  sessions: { id?: number; label?: string; isCurrent?: boolean }[];
}

export default function UploadsFilters({
  searchQuery,
  onSearchChange,
  statusFilter,
  onStatusChange,
  sessionFilter,
  onSessionChange,
  sessions,
}: UploadsFiltersProps) {
  return (
    <div className="flex flex-col gap-3 border-b border-[#E6E9F0] bg-[#F8F9FA] p-4 sm:flex-row sm:items-center sm:justify-between">
      <SearchField
        label="Search result sheets"
        placeholder="Search subject or class…"
        value={searchQuery}
        onChange={onSearchChange}
      />
      <div className="flex flex-wrap items-center gap-2">
        <SelectField label="Filter by session" value={sessionFilter} onChange={onSessionChange}>
          <option value="All Sessions">All sessions</option>
          {sessions.map((s) => (
            <option key={s.id} value={String(s.id)}>
              {s.label}
              {s.isCurrent ? ' (current)' : ''}
            </option>
          ))}
        </SelectField>
        <SelectField label="Filter by status" value={statusFilter} onChange={onStatusChange}>
          <option value="All Statuses">All statuses</option>
          <option value="DRAFT">Draft</option>
          <option value="PENDING">In review</option>
          <option value="APPROVED">Approved</option>
          <option value="REJECTED">Returned</option>
        </SelectField>
      </div>
    </div>
  );
}
