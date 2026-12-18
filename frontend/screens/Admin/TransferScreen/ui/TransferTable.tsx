'use client';

import { Loader2, Users } from 'lucide-react';
import type { TransferPerson, TransferTab } from '../utils';

const initials = (name: string) =>
  name
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0])
    .join('')
    .toUpperCase();

interface TransferTableProps {
  tab: TransferTab;
  people: TransferPerson[];
  selected: Map<number, TransferPerson>;
  isLoading?: boolean;
  isError?: boolean;
  onToggle: (people: TransferPerson[], checked: boolean) => void;
}

export default function TransferTable({ tab, people, selected, isLoading, isError, onToggle }: TransferTableProps) {
  if (isLoading) {
    return (
      <div className="flex items-center justify-center gap-2 p-12 text-[13px] text-[#8A94A6]">
        <Loader2 size={16} className="animate-spin" /> Loading {tab}...
      </div>
    );
  }

  if (isError) {
    return (
      <div className="p-12 text-center">
        <p className="text-[14px] font-semibold text-[#C62828]">Could not load {tab}</p>
        <p className="mt-1 text-[12px] text-[#8A94A6]">Check that the API is running, then refresh.</p>
      </div>
    );
  }

  if (people.length === 0) {
    return (
      <div className="p-12 text-center">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#F0F4FF]">
          <Users size={22} className="text-[#2F5BEA]" />
        </div>
        <p className="mt-3 text-[14px] font-semibold text-[#14213D]">No {tab} found</p>
        <p className="mt-1 text-[12px] text-[#8A94A6]">Try a different search, or switch branch in the top bar.</p>
      </div>
    );
  }

  const movable = people.filter((person) => !person.blocked);
  const allChecked = movable.length > 0 && movable.every((person) => selected.has(person.id));

  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[720px] table-fixed text-left text-[13px] text-[#5B6475]">
        <colgroup>
          <col className="w-14" />
          <col className="w-[34%]" />
          <col className="w-[22%]" />
          <col className="w-[20%]" />
          <col />
        </colgroup>
        <thead className="border-b border-[#E6E9F0] text-[10px] font-bold uppercase tracking-wider text-[#8A94A6]">
          <tr>
            <th className="px-5 py-3">
              <input
                type="checkbox"
                aria-label="Select everyone on this page"
                checked={allChecked}
                disabled={movable.length === 0}
                onChange={(e) => onToggle(movable, e.target.checked)}
                className="block h-4 w-4 accent-[#2F5BEA]"
              />
            </th>
            <th className="px-3 py-3">Name</th>
            <th className="px-3 py-3">{tab === 'students' ? 'Admission no.' : 'Staff no.'}</th>
            <th className="px-3 py-3">{tab === 'students' ? 'Class' : 'Role'}</th>
            <th className="px-3 py-3">Current branch</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-[#F0F2F5]">
          {people.map((person) => (
            <tr
              key={person.id}
              className={`transition ${selected.has(person.id) ? 'bg-[#F0F4FF]' : 'hover:bg-slate-50/50'}`}
            >
              <td className="px-5 py-3">
                <input
                  type="checkbox"
                  aria-label={`Select ${person.name}`}
                  checked={selected.has(person.id)}
                  disabled={Boolean(person.blocked)}
                  title={person.blocked}
                  onChange={(e) => onToggle([person], e.target.checked)}
                  className="block h-4 w-4 accent-[#2F5BEA] disabled:cursor-not-allowed"
                />
              </td>
              <td className="px-3 py-3">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#EEF2FF] text-[11px] font-bold text-[#2F5BEA]">
                    {initials(person.name)}
                  </span>
                  <div className="min-w-0">
                    <p className="truncate font-semibold text-[#14213D]">{person.name}</p>
                    {person.blocked && <p className="truncate text-[11px] text-[#8A94A6]">{person.blocked}</p>}
                  </div>
                </div>
              </td>
              <td className="truncate px-3 py-3 font-mono text-[12px]">{person.number}</td>
              <td className="truncate px-3 py-3 text-[12px]">{person.detail}</td>
              <td className="truncate px-3 py-3 text-[12px]">{person.branchName ?? '—'}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
