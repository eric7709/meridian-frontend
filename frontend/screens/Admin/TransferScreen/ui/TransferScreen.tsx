'use client';

import { useCallback, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import PageNumbers from '@/shared/ui/PageNumbers';
import { useQueryParams } from '@/shared/layout/utils/useQueryParams';
import { useBranchStore } from '@/features/branch/hooks/useBranchStore';
import { useSearchStaff } from '@/features/staff';
import { useSearchStudents } from '@/features/student';
import { useTransferHistory } from '@/features/transfer';
import TransferHeader from './TransferHeader';
import TransferFilters from './TransferFilters';
import TransferTable from './TransferTable';
import TransferHistoryTable from './TransferHistoryTable';
import TransferModal from './TransferModal';
import { PAGE_SIZE, fromStaff, fromStudent, type ScreenTab, type TransferPerson, type TransferTab } from '../utils';

const NOTHING = new Map<number, TransferPerson>();
const arrow =
  'flex h-7 w-7 items-center justify-center rounded-md border border-[#E6E9F0] bg-white text-[#8A94A6] transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50';

export default function TransferScreen() {
  const { searchParams, setParams } = useQueryParams();
  const requested = searchParams.get('tab');
  const view: ScreenTab = requested === 'staff' || requested === 'history' ? requested : 'students';
  const tab: TransferTab = view === 'staff' ? 'staff' : 'students';
  const searchQuery = searchParams.get('q') || '';
  const page = Number(searchParams.get('page')) || 1;

  const params = { page, limit: PAGE_SIZE, search: searchQuery || undefined, sortBy: 'createdAt' };
  const students = useSearchStudents(params);
  const staff = useSearchStaff(params);
  const history = useTransferHistory(
    { page, limit: PAGE_SIZE, search: searchQuery || undefined },
    view === 'history',
  );
  const query = view === 'history' ? history : view === 'students' ? students : staff;
  const people =
    tab === 'students'
      ? (students.data?.data ?? []).map(fromStudent)
      : (staff.data?.data ?? []).map(fromStaff);
  const totalPages = query.data?.totalPages ?? 0;

  // A selection belongs to one tab and one top-bar branch; changing either starts afresh.
  const branch = useBranchStore((state) => state.selectedBranchId);
  const scope = `${view}:${branch}`;
  const [selection, setSelection] = useState({ scope, people: NOTHING });
  const selected = selection.scope === scope ? selection.people : NOTHING;
  const [isModalOpen, setIsModalOpen] = useState(false);

  const toggle = (rows: TransferPerson[], checked: boolean) => {
    const next = new Map(selected);
    rows.forEach((row) => (checked ? next.set(row.id, row) : next.delete(row.id)));
    setSelection({ scope, people: next });
  };

  const onSearchChange = useCallback((q: string) => setParams({ q, page: '' }), [setParams]);
  const goTo = (next: number) => setParams({ page: next === 1 ? '' : String(next) });

  return (
    <div className="min-h-full font-sans text-slate-800">
      <div className="space-y-4">
        <TransferHeader
          selectedCount={selected.size}
          onTransferClick={() => setIsModalOpen(true)}
          showButton={view !== 'history'}
        />

        <div className="rounded-xl border border-[#E6E9F0] bg-white shadow-[0_2px_12px_rgba(20,33,61,0.04)]">
          <TransferFilters
            tab={view}
            searchQuery={searchQuery}
            onTabChange={(value) => setParams({ tab: value === 'students' ? '' : value, q: '', page: '' })}
            onSearchChange={onSearchChange}
          />

          {view === 'history' ? (
            <TransferHistoryTable rows={history.data?.data ?? []} isLoading={history.isPending} isError={history.isError} />
          ) : (
            <TransferTable
              tab={tab}
              people={people}
              selected={selected}
              isLoading={query.isPending}
              isError={query.isError}
              onToggle={toggle}
            />
          )}

          {totalPages > 1 && (
            <div className="flex items-center justify-end gap-1 border-t border-[#E6E9F0] p-4">
              <button type="button" aria-label="Previous page" disabled={page <= 1} onClick={() => goTo(page - 1)} className={arrow}>
                <ChevronLeft size={14} />
              </button>
              <PageNumbers page={page} totalPages={totalPages} onPageChange={goTo} />
              <button type="button" aria-label="Next page" disabled={page >= totalPages} onClick={() => goTo(page + 1)} className={arrow}>
                <ChevronRight size={14} />
              </button>
            </div>
          )}
        </div>
      </div>

      {isModalOpen && selected.size > 0 && (
        <TransferModal
          tab={tab}
          people={Array.from(selected.values())}
          onClose={() => setIsModalOpen(false)}
          onTransferred={() => {
            setSelection({ scope, people: NOTHING });
            setIsModalOpen(false);
          }}
        />
      )}
    </div>
  );
}
