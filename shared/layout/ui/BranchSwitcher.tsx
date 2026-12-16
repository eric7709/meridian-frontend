'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { Building2, Check, ChevronDown, Layers, Search } from 'lucide-react';
import axiosInstance from '@/shared/utils/axiosInstance';
import { apiPath } from '@/features/common/utils';
import { useBranchStore } from '@/features/branch/hooks/useBranchStore';

type BranchOption = { id: number; name: string };

const LINE = '1px solid #EDF0F5';
const SEARCH_THRESHOLD = 6;

export default function BranchSwitcher() {
  const queryClient = useQueryClient();
  const selectedBranch = useBranchStore((state) => state.selectedBranchId);
  const setSelectedBranch = useBranchStore((state) => state.setSelectedBranchId);
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const rootRef = useRef<HTMLDivElement>(null);

  const branches = useQuery({
    queryKey: ['branch-switcher-options'],
    queryFn: async () => (await axiosInstance.get<BranchOption[]>(apiPath('/branches/switcher'))).data,
  });
  const list = useMemo(() => branches.data ?? [], [branches.data]);
  const current = list.find((branch) => String(branch.id) === selectedBranch);
  const visible = list.filter((branch) => branch.name.toLowerCase().includes(query.trim().toLowerCase()));

  useEffect(() => {
    if (!open) return;
    const onPointer = (event: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(event.target as Node)) setOpen(false);
    };
    const onKey = (event: KeyboardEvent) => { if (event.key === 'Escape') setOpen(false); };
    document.addEventListener('mousedown', onPointer);
    document.addEventListener('keydown', onKey);
    return () => { document.removeEventListener('mousedown', onPointer); document.removeEventListener('keydown', onKey); };
  }, [open]);

  const choose = (value: string) => {
    setOpen(false);
    setQuery('');
    if (value === selectedBranch) return;
    setSelectedBranch(value);
    // Refresh branch-scoped data without reloading the entire application.
    void queryClient.invalidateQueries();
  };

  const row = (active: boolean) =>
    `flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-[13px] transition ${active ? 'bg-[#EEF2FF] font-bold text-[#2F5BEA]' : 'font-medium text-[#14213D] hover:bg-[#F4F6FB]'}`;

  return (
    <div ref={rootRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        disabled={branches.isLoading || !list.length}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label="Select branch"
        style={{ border: open ? '1px solid #2F5BEA' : LINE }}
        className="flex h-10 items-center gap-2 rounded-xl bg-white pl-2 pr-2.5 text-left shadow-sm transition hover:bg-[#F8F9FC] disabled:cursor-not-allowed disabled:opacity-60"
      >
        <span className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg ${current ? 'bg-[#EEF2FF] text-[#2F5BEA]' : 'bg-[#F1F3F8] text-[#5B6475]'}`}>
          {current ? <Building2 size={14} /> : <Layers size={14} />}
        </span>
        {/* The label column is exactly as wide as "All branches", which is never cut; anything longer gets an ellipsis. */}
        <span className="hidden shrink-0 leading-tight sm:block">
          <span className="block whitespace-nowrap text-[9px] font-bold uppercase tracking-wider text-[#8A94A6]">Branch</span>
          <span className="block text-[12px] font-bold" style={{ position: 'relative' }}>
            {/* Hidden copy of "All branches": it sets the column width, so the visible name below can never be wider. */}
            <span aria-hidden="true" className="block whitespace-nowrap" style={{ visibility: 'hidden' }}>All branches</span>
            <span
              title={current?.name ?? 'All branches'}
              className="block text-[#14213D]"
              style={{ position: 'absolute', top: 0, left: 0, right: 0, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}
            >
              {current?.name ?? 'All branches'}
            </span>
          </span>
        </span>
        <ChevronDown size={14} className={`shrink-0 text-[#8A94A6] transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>

      {open && (
        <div
          role="listbox"
          style={{ border: LINE, boxShadow: '0 18px 40px rgba(20, 33, 61, 0.14)' }}
          className="absolute right-0 top-[calc(100%+8px)] z-50 w-[260px] overflow-hidden rounded-xl bg-white"
        >
          {list.length > SEARCH_THRESHOLD && (
            <div style={{ borderBottom: LINE }} className="p-2">
              <div className="relative">
                <Search size={13} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-[#8A94A6]" />
                <input autoFocus value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search branches…" style={{ border: LINE }} className="h-8 w-full rounded-lg bg-[#F8F9FC] pl-8 pr-2 text-[12px] text-[#14213D] outline-none placeholder:text-[#8A94A6] focus:ring-2 focus:ring-[#2F5BEA]/25" />
              </div>
            </div>
          )}

          <div className="max-h-[300px] overflow-y-auto p-1.5">
            {!query && (
              <button type="button" role="option" aria-selected={!selectedBranch} onClick={() => choose('')} className={row(!selectedBranch)}>
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#F1F3F8] text-[#5B6475]"><Layers size={14} /></span>
                <span className="min-w-0 flex-1"><span className="block whitespace-nowrap">All branches</span><span className="block text-[10px] font-medium text-[#8A94A6]">Combined view</span></span>
                {!selectedBranch && <Check size={15} />}
              </button>
            )}
            {visible.map((branch) => {
              const active = String(branch.id) === selectedBranch;
              return (
                <button key={branch.id} type="button" role="option" aria-selected={active} onClick={() => choose(String(branch.id))} className={row(active)}>
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#EEF2FF] text-[#2F5BEA]"><Building2 size={14} /></span>
                  <span className="min-w-0 flex-1 truncate">{branch.name}</span>
                  {active && <Check size={15} />}
                </button>
              );
            })}
            {query && !visible.length && <p className="px-3 py-4 text-center text-[12px] text-[#8A94A6]">No branch matches.</p>}
          </div>
        </div>
      )}
    </div>
  );
}
