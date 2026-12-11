import SearchField from '../../shared/ui/SearchField';
import SelectField from '../../shared/ui/SelectField';

interface StudentsFiltersProps {
  searchQuery: string;
  onSearchChange: (val: string) => void;
  classFilter: string;
  onClassChange: (val: string) => void;
  subjectFilter: string;
  onSubjectChange: (val: string) => void;
  classes: string[];
  subjects: string[];
}

export default function StudentsFilters({
  searchQuery,
  onSearchChange,
  classFilter,
  onClassChange,
  subjectFilter,
  onSubjectChange,
  classes,
  subjects,
}: StudentsFiltersProps) {
  return (
    <div className="flex flex-col gap-3 border-b border-[#E6E9F0] bg-[#F8F9FA] p-4 sm:flex-row sm:items-center sm:justify-between">
      <SearchField
        label="Search students"
        placeholder="Search by name or ID"
        value={searchQuery}
        onChange={onSearchChange}
      />

      <div className="flex flex-wrap items-center gap-2">
        <SelectField label="Filter by class" value={classFilter} onChange={onClassChange}>
          <option>All Classes</option>
          {classes.map((name) => (
            <option key={name}>{name}</option>
          ))}
        </SelectField>

        <SelectField label="Filter by subject" value={subjectFilter} onChange={onSubjectChange}>
          <option>All Subjects</option>
          {subjects.map((name) => (
            <option key={name}>{name}</option>
          ))}
        </SelectField>
      </div>
    </div>
  );
}
