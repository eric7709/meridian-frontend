'use client';

import { useEffect, useMemo, useState } from 'react';
import { useSearchClassRooms } from '@/features/classroom/hooks/useSearchClassRooms';
import { useGetClassRoom } from '@/features/classroom/hooks/useGetClassRoom';
import SearchableSelect from './SearchableSelect';

const PAGE_SIZE = 10;

/** "SS3A" -> "SS3 A". The class name already carries its arm, so no "(A)" suffix. */
export const classLabel = (item: { name?: string; level?: string; arm?: string; classKey?: string }) => {
  const key = item.classKey?.trim();
  if (key) return key.replace(/^(.+?\d)\s*([A-Za-z]+)$/, '$1 $2');
  return (item.name || item.level || 'Class').trim().replace(/\s+/g, ' ');
};

interface ClassFilterSelectProps {
  /** Selected class id as a string; empty means all classes. */
  value: string;
  onChange: (classId: string) => void;
  className?: string;
}

/**
 * Class filter for list screens. Nothing is fetched until the list is opened; after that the
 * classes are searched and paged on the server, so a school with hundreds of classes stays fast.
 */
export default function ClassFilterSelect({ value, onChange, className = 'w-[170px]' }: ClassFilterSelectProps) {
  const [opened, setOpened] = useState(false);
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [text, setText] = useState('');

  const classes = useSearchClassRooms(
    { search: search || undefined, page, limit: PAGE_SIZE, sortBy: 'name', sortDirection: 'asc' },
    { enabled: opened },
  );
  const options = useMemo(
    () => (classes.data?.data ?? []).filter((item) => item.id != null).map((item) => ({ value: String(item.id), label: classLabel(item) })),
    [classes.data],
  );

  // A class picked earlier (or taken from the URL) needs its name before the list is ever opened.
  const selected = useGetClassRoom(value ? Number(value) : undefined);
  useEffect(() => {
    if (!value) { setText(''); return; }
    const found = options.find((option) => option.value === value);
    if (found) setText(found.label);
    else if (selected.data) setText(classLabel(selected.data));
  }, [value, options, selected.data]);

  return (
    <div className={className}>
      <SearchableSelect
        label="Class"
        hideLabel
        compact
        dropdownMinWidth={260}
        options={options}
        value={value}
        selectedText={text}
        onChange={onChange}
        onSearch={(next) => { setOpened(true); setSearch(next); setPage(1); }}
        page={page}
        totalPages={classes.data?.totalPages ?? 1}
        onPageChange={setPage}
        placeholder="All Classes"
        clearLabel="All Classes"
        searchPlaceholder="Search class e.g. SS3 A"
      />
    </div>
  );
}
