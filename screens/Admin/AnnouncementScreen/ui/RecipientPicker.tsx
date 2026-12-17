'use client';

import { useEffect, useRef, useState } from 'react';
import { Check, Search, X } from 'lucide-react';
import { useSearchUsers } from '@/features/user/hooks/useSearchUsers';
import { useAnnouncementGroups } from '@/features/announcement/hooks/useAnnouncementGroups';

export type Group = 'ALL' | 'STUDENT' | 'TEACHER' | 'PREFECTS' | 'CLASS_CAPTAINS' | 'STUDENT_LEADERS';

export interface Person {
  id: number;
  fullName: string;
  role?: string;
}

/** A class / subject / department set, kept as one chip. */
export interface PersonSet {
  key: string;
  label: string;
  members: Person[];
}

export interface Recipients {
  /** Everyone / all students / all teachers / prefects / class captains, or null when picking people and sets. */
  group: Group | null;
  people: Person[];
  sets: PersonSet[];
}

/** Every distinct person id the selection resolves to (only for people and sets). */
export const recipientIds = (r: Recipients): number[] => {
  const ids = new Set<number>(r.people.map((p) => p.id));
  r.sets.forEach((set) => set.members.forEach((m) => ids.add(m.id)));
  return [...ids];
};

const GROUPS: { value: Group; label: string }[] = [
  { value: 'ALL', label: 'Everyone' },
  { value: 'STUDENT', label: 'All students' },
  { value: 'TEACHER', label: 'All teachers' },
  { value: 'PREFECTS', label: 'Prefects only' },
  { value: 'CLASS_CAPTAINS', label: 'Class captains only' },
  { value: 'STUDENT_LEADERS', label: 'Class captains & prefects' },
];

const ROLE_LABEL: Record<string, string> = {
  STUDENT: 'Student',
  TEACHER: 'Teacher',
  ADMIN: 'Admin',
  IT_SUPPORT: 'IT support',
};

interface RecipientPickerProps {
  value: Recipients;
  onChange: (value: Recipients) => void;
  /** Branch whose classes and people to offer (superadmin). Undefined = the top-bar branch; null = every branch. */
  branchId?: string | null;
}

export default function RecipientPicker({ value, onChange, branchId }: RecipientPickerProps) {
  const [open, setOpen] = useState(false);
  const [tab, setTab] = useState<'groups' | 'people'>('groups');
  const [query, setQuery] = useState('');
  const [debounced, setDebounced] = useState('');
  const boxRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const t = setTimeout(() => setDebounced(query.trim()), 250);
    return () => clearTimeout(t);
  }, [query]);

  useEffect(() => {
    const onDown = (e: MouseEvent) => {
      if (boxRef.current && !boxRef.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('mousedown', onDown);
    return () => document.removeEventListener('mousedown', onDown);
  }, []);

  const groupsQuery = useAnnouncementGroups(true, { branchId });
  const users = useSearchUsers({
    search: debounced || undefined,
    active: true,
    limit: 20,
    sortBy: 'fullName',
    sortDirection: 'asc',
  }, { branchId });

  const selectedIds = new Set(value.people.map((p) => p.id));
  const selectedSets = new Set(value.sets.map((x) => x.key));
  const results = (users.data?.data ?? []).filter((u) => u.id != null && u.fullName);
  const q = query.trim().toLowerCase();
  const broad = GROUPS.filter((g) => !q || g.label.toLowerCase().includes(q));
  const sets = (groupsQuery.data ?? []).filter((g) => !q || g.label.toLowerCase().includes(q));

  const pickGroup = (group: Group) => {
    onChange({ group, people: [], sets: [] });
    setQuery('');
    setOpen(false);
  };

  const toggleSet = (g: { key: string; label: string; members: { id: number; fullName?: string; role?: string }[] }) => {
    const next = selectedSets.has(g.key)
      ? value.sets.filter((x) => x.key !== g.key)
      : [...value.sets, { key: g.key, label: g.label, members: g.members.map((m) => ({ id: m.id, fullName: m.fullName ?? `User ${m.id}`, role: m.role })) }];
    onChange({ group: null, people: value.people, sets: next });
  };

  const togglePerson = (p: Person) => {
    const people = selectedIds.has(p.id) ? value.people.filter((x) => x.id !== p.id) : [...value.people, p];
    onChange({ group: null, people, sets: value.sets });
    setQuery('');
    inputRef.current?.focus();
  };

  const removeLast = () => {
    if (value.group) onChange({ group: null, people: [], sets: [] });
    else if (value.people.length) onChange({ group: null, people: value.people.slice(0, -1), sets: value.sets });
    else if (value.sets.length) onChange({ group: null, people: [], sets: value.sets.slice(0, -1) });
  };

  const groupLabel = GROUPS.find((g) => g.value === value.group)?.label;
  const empty = !value.group && value.people.length === 0 && value.sets.length === 0;

  return (
    <div ref={boxRef}>
      <div
        onClick={() => {
          setOpen(true);
          inputRef.current?.focus();
        }}
        className={`flex min-h-[42px] w-full cursor-text flex-wrap items-center gap-1.5 rounded-lg border bg-white px-2 py-1.5 ${
          open ? 'border-[#2F5BEA] ring-2 ring-[#2F5BEA]/20' : 'border-[#E6E9F0]'
        }`}
      >
        {groupLabel && (
          <Chip label={groupLabel} onRemove={() => onChange({ group: null, people: [], sets: [] })} />
        )}
        {value.sets.map((x) => (
          <Chip key={x.key} label={`${x.label} (${x.members.length})`} onRemove={() => onChange({ ...value, sets: value.sets.filter((y) => y.key !== x.key) })} />
        ))}
        {value.people.map((p) => (
          <Chip key={p.id} label={p.fullName} onRemove={() => togglePerson(p)} />
        ))}
        <input
          ref={inputRef}
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setOpen(true);
          }}
          onFocus={() => setOpen(true)}
          onKeyDown={(e) => {
            if (e.key === 'Backspace' && query === '') removeLast();
            if (e.key === 'Escape' && open) {
              e.stopPropagation();
              setOpen(false);
            }
          }}
          placeholder={empty ? 'Search classes, teachers or people…' : 'Add more…'}
          aria-label="Search people"
          className="min-w-[120px] flex-1 bg-transparent px-1 py-0.5 text-[13px] text-[#14213D] outline-none placeholder:text-[#8A94A6]"
        />
      </div>

      {open && (
        <div className="mt-1 w-full overflow-hidden rounded-lg border border-[#E6E9F0] bg-white shadow-sm">
          <div className="flex border-b border-[#E6E9F0] text-[12px] font-semibold">
            {(['groups', 'people'] as const).map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setTab(t)}
                className={`flex-1 px-3 py-2 transition ${
                  tab === t ? 'border-b-2 border-[#2F5BEA] text-[#2F5BEA]' : 'text-[#8A94A6] hover:text-[#14213D]'
                }`}
              >
                {t === 'groups' ? 'Groups & classes' : 'People'}
              </button>
            ))}
          </div>
          <div className="max-h-44 overflow-y-auto overscroll-contain py-1 [scrollbar-color:#C9D1E3_transparent] [scrollbar-width:thin] [&::-webkit-scrollbar]:block [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-[#C9D1E3]">
            {tab === 'groups' ? (
              <>
                {broad.map((g) => (
                  <Row key={g.value} label={g.label} selected={value.group === g.value} onClick={() => pickGroup(g.value)} />
                ))}
                {groupsQuery.isLoading ? (
                  <p className="px-3 py-2 text-[12px] text-[#8A94A6]">Loading classes…</p>
                ) : groupsQuery.isError ? (
                  <p className="px-3 py-2 text-[12px] text-red-600">Could not load classes.</p>
                ) : (
                  sets.map((g) => (
                    <Row
                      key={g.key}
                      label={g.label}
                      hint={`${g.members.length}`}
                      selected={selectedSets.has(g.key)}
                      onClick={() => toggleSet(g)}
                    />
                  ))
                )}
                {broad.length === 0 && sets.length === 0 && !groupsQuery.isLoading && (
                  <p className="px-3 py-2 text-[12px] text-[#8A94A6]">No groups found</p>
                )}
              </>
            ) : users.isLoading ? (
              <p className="px-3 py-2 text-[12px] text-[#8A94A6]">Searching…</p>
            ) : results.length === 0 ? (
              <p className="px-3 py-2 text-[12px] text-[#8A94A6]">No people found</p>
            ) : (
              results.map((u) => (
                <Row
                  key={u.id}
                  label={u.fullName!}
                  hint={u.role ? ROLE_LABEL[u.role] ?? u.role : undefined}
                  selected={selectedIds.has(u.id!)}
                  onClick={() => togglePerson({ id: u.id!, fullName: u.fullName!, role: u.role })}
                />
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
}

function Chip({ label, onRemove }: { label: string; onRemove: () => void }) {
  return (
    <span className="inline-flex items-center gap-1 rounded-md bg-[#EAF0FF] py-0.5 pl-2 pr-1 text-[12px] font-semibold text-[#2F5BEA]">
      {label}
      <button
        type="button"
        aria-label={`Remove ${label}`}
        onClick={(e) => {
          e.stopPropagation();
          onRemove();
        }}
        className="rounded p-0.5 hover:bg-[#2F5BEA]/15"
      >
        <X size={11} aria-hidden="true" />
      </button>
    </span>
  );
}

function Row({ label, hint, selected, onClick }: { label: string; hint?: string; selected: boolean; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`flex w-full items-center justify-between gap-2 px-3 py-2 text-left text-[12px] font-medium transition ${
        selected ? 'bg-[#F0F4FF] text-[#2F5BEA]' : 'text-[#14213D] hover:bg-[#F8F9FA]'
      }`}
    >
      <span className="truncate">{label}</span>
      <span className="flex shrink-0 items-center gap-2">
        {hint && <span className="text-[11px] font-normal text-[#8A94A6]">{hint}</span>}
        {selected && <Check size={12} aria-hidden="true" />}
      </span>
    </button>
  );
}
