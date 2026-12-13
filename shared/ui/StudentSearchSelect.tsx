'use client';

import { useEffect, useState } from 'react';
import { useGetStudent } from '@/features/student/hooks/useGetStudent';
import { useSearchStudents } from '@/features/student/hooks/useSearchStudents';
import SearchableSelect from './SearchableSelect';

interface Props {
  label: string;
  value: string;
  onChange: (value: string, name: string) => void;
  classId?: number;
  placeholder?: string;
  required?: boolean;
  clearable?: boolean;
  disabledValues?: string[];
}

/** Student picker that asks the search endpoint for 10 matches at a time. */
export default function StudentSearchSelect({ classId, clearable, disabledValues = [], onChange, ...props }: Props) {
  const [text, setText] = useState('');
  const [search, setSearch] = useState('');
  useEffect(() => {
    const timer = setTimeout(() => setSearch(text.trim()), 300);
    return () => clearTimeout(timer);
  }, [text]);
  const results = useSearchStudents({ search: search || undefined, currentClassId: classId, page: 1, limit: 10 });
  const selected = useGetStudent(props.value ? Number(props.value) : undefined);
  const matches = (results.data?.data ?? []).map((s) => ({
    value: String(s.id),
    label: `${s.userFullName ?? 'Unnamed student'}${s.studentNo ? ` (${s.studentNo})` : ''}`,
    disabled: disabledValues.includes(String(s.id)),
  }));
  return (
    <SearchableSelect
      {...props}
      options={clearable && props.value ? [{ value: '', label: 'Remove student' }, ...matches] : matches}
      selectedText={selected.data?.userFullName}
      onSearch={setText}
      searchPlaceholder="Search name or student no."
      onChange={(value) => onChange(value, matches.find((m) => m.value === value)?.label ?? '')}
    />
  );
}
