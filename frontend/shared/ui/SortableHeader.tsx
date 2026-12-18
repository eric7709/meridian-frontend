'use client';

import { ChevronDown, ChevronUp, ChevronsUpDown } from 'lucide-react';
import type { SortOrder } from '@/shared/layout/utils/sort';

interface SortableHeaderProps {
  label: string;
  column: string;
  sort: string;
  order: SortOrder;
  onSort: (column: string) => void;
  align?: 'left' | 'center' | 'right';
  className?: string; // padding, e.g. "px-3 py-3"
}

const alignCls = { left: 'text-left', center: 'text-center', right: 'text-right' };

export default function SortableHeader({
  label,
  column,
  sort,
  order,
  onSort,
  align = 'left',
  className = 'px-3 py-3',
}: SortableHeaderProps) {
  const active = sort === column;
  const Icon = !active ? ChevronsUpDown : order === 'asc' ? ChevronUp : ChevronDown;

  return (
    <th
      scope="col"
      aria-sort={active ? (order === 'asc' ? 'ascending' : 'descending') : 'none'}
      className={`${className} ${alignCls[align]}`}
    >
      <button
        type="button"
        onClick={() => onSort(column)}
        className="group inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider transition-colors hover:text-[#14213D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2F5BEA]"
      >
        {label}
        <Icon
          size={12}
          aria-hidden="true"
          className={active ? 'text-[#2F5BEA]' : 'text-[#C9D1E3] transition-colors group-hover:text-[#8A94A6]'}
        />
      </button>
    </th>
  );
}
