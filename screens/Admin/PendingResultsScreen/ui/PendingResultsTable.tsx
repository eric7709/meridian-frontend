'use client';

import { useSearchParams } from 'next/navigation';
import { useSearchResultSheets } from '@/features/resultSheet/hooks/useSearchResultSheets';
import ResultsTable from '@/screens/Admin/ResultsScreen/ui/ResultsTable';

export default function PendingResultsTable() {
  const params = useSearchParams();
  const page = Number(params.get('page')) || 1;
  const limit = Number(params.get('limit')) || 10;
  const results = useSearchResultSheets({ search: params.get('q') || undefined, status: 'PENDING', classId: Number(params.get('classId')) || undefined, sessionId: Number(params.get('sessionId')) || undefined, teacherId: Number(params.get('teacherId')) || undefined, page, limit, sortBy: params.get('sort') || 'submittedAt', sortDirection: params.get('order') || 'desc' });
  return <ResultsTable results={results.data?.data ?? []} isLoading={results.isPending} isError={results.isError}/>;
}
