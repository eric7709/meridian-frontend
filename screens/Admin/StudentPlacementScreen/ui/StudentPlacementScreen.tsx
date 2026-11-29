'use client';

import { useMemo, useState } from 'react';
import { useRouter, usePathname, useSearchParams } from 'next/navigation';
import StudentPlacementHeader from './StudentPlacementHeader';
import StudentPlacementFilters from './StudentPlacementFilters';
import StudentPlacementTable from './StudentPlacementTable';
import StudentPlacementPagination from './StudentPlacementPagination';
import StudentPlacementFormModal from './StudentPlacementFormModal';
import StudentPlacementDeleteModal from './StudentPlacementDeleteModal';
import StudentPlacementPromoteModal from './StudentPlacementPromoteModal';
import { ALL_PLACEMENTS, PAGE_SIZE } from '../utils/constants';
import type { EnrollmentResponse } from '../utils/types';

export default function StudentPlacementScreen() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const searchQuery   = searchParams.get('q')       || '';
  const sessionFilter = searchParams.get('session') || '';
  const classFilter   = searchParams.get('class')   || '';

  const updateQueryParams = (key: string, value: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (value === '' || value.startsWith('All ')) params.delete(key);
    else params.set(key, value);
    params.set('page', '1');
    router.replace(`${pathname}?${params.toString()}`, { scroll: false });
  };

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [isPromoteOpen, setIsPromoteOpen] = useState(false);
  const [deleting, setDeleting] = useState<EnrollmentResponse | null>(null);

  const filtered = useMemo(() => {
    return ALL_PLACEMENTS.filter((p) => {
      const matchesSearch = !searchQuery || p.studentName.toLowerCase().includes(searchQuery.toLowerCase()) || p.studentNo.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesSession = !sessionFilter || p.sessionLabel === sessionFilter;
      const matchesClass = !classFilter || p.className === classFilter;
      return matchesSearch && matchesSession && matchesClass;
    });
  }, [searchQuery, sessionFilter, classFilter]);

  const handleConfirmDelete = async (id: number) => {
    console.log('Removing placement:', id);
    await new Promise((r) => setTimeout(r, 600));
    setDeleting(null);
  };

  return (
    <div className="min-h-full font-sans text-slate-800">
      <div className="space-y-4">
        <StudentPlacementHeader onAddClick={() => setIsFormOpen(true)} onPromoteClick={() => setIsPromoteOpen(true)} />

        <div className="rounded-xl border border-[#E6E9F0] bg-white shadow-[0_2px_12px_rgba(20,33,61,0.04)]">
          <StudentPlacementFilters
            searchQuery={searchQuery} onSearchChange={(v) => updateQueryParams('q', v)}
            sessionFilter={sessionFilter} onSessionChange={(v) => updateQueryParams('session', v)}
            classFilter={classFilter} onClassChange={(v) => updateQueryParams('class', v)}
          />
          <StudentPlacementTable
            placements={filtered}
            onViewClick={() => {}}
            onDeleteClick={setDeleting}
          />
          <StudentPlacementPagination totalItems={filtered.length} pageSize={PAGE_SIZE} />
        </div>
      </div>

      {isFormOpen && <StudentPlacementFormModal onClose={() => setIsFormOpen(false)} />}
      {isPromoteOpen && <StudentPlacementPromoteModal onClose={() => setIsPromoteOpen(false)} />}
      {deleting && <StudentPlacementDeleteModal placement={deleting} onClose={() => setDeleting(null)} onConfirm={handleConfirmDelete} />}
    </div>
  );
}
