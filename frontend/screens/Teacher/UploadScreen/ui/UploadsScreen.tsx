'use client';

import { useRouter, usePathname, useSearchParams } from 'next/navigation';
import { useSearchAcademicSessions } from '@/features/academicSession/hooks/useSearchAcademicSessions';
import { usePortalResultSheets } from '@/features/portal/hooks/usePortalResultSheets';
import type { ResultSheetStatus } from '@/features/resultSheet/types';
import UploadsHeader from './UploadsHeader';
import UploadsFilters from './UploadsFilters';
import UploadsTable from './UploadsTable';
import UploadsPagination from './UploadsPagination';

export default function UploadsScreen() {
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();

  const page = Number(params.get('page') || 1);
  const limit = Number(params.get('limit') || 10);
  const query = params.get('q') || '';
  const status = params.get('status') || undefined;
  const session = params.get('session') || '';
  const sort = params.get('sort') || 'submittedAt';
  const order = params.get('order') || 'desc';

  const sessionsQuery = useSearchAcademicSessions({ page: 1, limit: 100 });
  const sessions = sessionsQuery.data?.data ?? [];

  const result = usePortalResultSheets({
    sessionId: session ? Number(session) : undefined,
    search: query || undefined,
    status: status as ResultSheetStatus | undefined,
    page,
    limit,
    sortBy: sort,
    sortDirection: order,
  });

  const rows = result.data?.data ?? [];
  const total = result.data?.total ?? 0;

  const replaceParams = (mutate: (next: URLSearchParams) => void) => {
    const next = new URLSearchParams(params.toString());
    mutate(next);
    router.replace(`${pathname}?${next.toString()}`, { scroll: false });
  };

  const update = (key: string, value: string) =>
    replaceParams((next) => {
      if (!value || value.startsWith('All ')) next.delete(key);
      else next.set(key, value);
      // Any filter change goes back to the first page; a page change keeps its own value.
      if (key !== 'page') next.set('page', '1');
    });

  const toggleSort = (key: string) =>
    replaceParams((next) => {
      next.set('sort', key);
      next.set('order', sort === key && order === 'asc' ? 'desc' : 'asc');
    });

  return (
    <div className="min-h-full font-sans text-slate-800">
      <div className="space-y-4">
        <UploadsHeader total={result.data ? total : undefined} />

        <div className="overflow-hidden rounded-xl border border-[#E6E9F0] bg-white shadow-[0_2px_12px_rgba(20,33,61,0.04)]">
          <UploadsFilters
            searchQuery={query}
            onSearchChange={(v) => update('q', v)}
            statusFilter={status || 'All Statuses'}
            onStatusChange={(v) => update('status', v === 'All Statuses' ? '' : v)}
            sessionFilter={session || 'All Sessions'}
            onSessionChange={(v) => update('session', v === 'All Sessions' ? '' : v)}
            sessions={sessions}
          />

          {result.error ? (
            <p role="alert" className="m-4 rounded-lg bg-red-50 p-3 text-xs text-red-700">
              {(result.error as Error).message || 'Unable to load result sheets.'}
            </p>
          ) : (
            <UploadsTable rows={rows} loading={result.isLoading} sort={sort} order={order} onSort={toggleSort} />
          )}

          <UploadsPagination
            currentPage={page}
            totalItems={total}
            pageSize={limit}
            onPageChange={(v) => update('page', String(v))}
          />
        </div>
      </div>
    </div>
  );
}
