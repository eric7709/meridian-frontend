'use client';
import { getErrorMessage } from '@/shared/utils/apiError';

import { useParams, useRouter } from 'next/navigation';
import { useMemo, useState } from 'react';
import {
  useApproveResultSheet,
  useGetResultSheet,
  useRejectResultSheet,
  useResultSheetExport,
  useResultSheetScores,
} from '@/features/resultSheet/hooks';
import { PASS_MARK, type RosterFilter } from '../utils';
import ResultReviewHeader from './ResultReviewHeader';
import ResultReviewRejectPanel from './ResultReviewRejectPanel';
import ResultReviewSummary from './ResultReviewSummary';
import ResultReviewGradeDistribution from './ResultReviewGradeDistribution';
import ResultReviewTable from './ResultReviewTable';

export default function ResultReviewScreen() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const id = Number(params.id);

  const sheet = useGetResultSheet(id);
  const roster = useResultSheetScores(id);
  const approve = useApproveResultSheet();
  const reject = useRejectResultSheet();
  const exportSheet = useResultSheetExport();

  const [reason, setReason] = useState('');
  const [showReject, setShowReject] = useState(false);
  const [filter, setFilter] = useState<RosterFilter>('all');
  const [search, setSearch] = useState('');

  const data = sheet.data;
  const scores = roster.data;
  const allRows = useMemo(() => scores?.rows ?? [], [scores?.rows]);
  const pending = data?.status === 'PENDING';
  const busy = approve.isPending || reject.isPending;

  const total = scores?.total ?? allRows.length;
  const marked = scores?.marked ?? allRows.filter((r) => r.marked).length;
  const average = scores?.average == null ? null : Number(scores.average);
  const passed = allRows.filter((r) => r.marked && (r.total ?? 0) >= PASS_MARK).length;
  const passRate = marked > 0 ? Math.round((passed / marked) * 100) : null;

  const visibleRows = useMemo(() => {
    const needle = search.trim().toLowerCase();
    return allRows.filter((r) => {
      if (filter === 'scored' && !r.marked) return false;
      if (filter === 'notScored' && r.marked) return false;
      if (!needle) return true;
      return `${r.studentName ?? ''} ${r.studentNo ?? ''}`.toLowerCase().includes(needle);
    });
  }, [allRows, filter, search]);

  const runExport = async () => {
    const blob = await exportSheet.mutateAsync(id);
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${data?.code || `result-sheet-${id}`}.xlsx`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleApprove = async () => {
    await approve.mutateAsync(id);
    router.push('/admin/results/pending');
  };

  const handleReject = async () => {
    if (!reason.trim()) return;
    await reject.mutateAsync({ id, payload: { reason: reason.trim() } });
    router.push('/admin/results/pending');
  };

  const error = sheet.error || roster.error || approve.error || reject.error || exportSheet.error;

  return (
    <div className="space-y-5 pb-10 font-sans text-slate-800">
      <ResultReviewHeader
        sheet={data}
        pending={pending}
        canApprove={marked > 0}
        exporting={exportSheet.isPending}
        approving={approve.isPending}
        busy={busy}
        onExport={runExport}
        onApprove={handleApprove}
        onToggleReject={() => setShowReject((v) => !v)}
      />

      {showReject && (
        <ResultReviewRejectPanel
          reason={reason}
          rejecting={reject.isPending}
          onReasonChange={setReason}
          onCancel={() => setShowReject(false)}
          onConfirm={handleReject}
        />
      )}

      {error && (
        <p role="alert" className="rounded-lg bg-red-50 p-3 text-xs text-red-700">
          {getErrorMessage(error, 'Unable to complete result review.')}
        </p>
      )}

      <ResultReviewSummary
        loading={roster.isLoading}
        total={total}
        marked={marked}
        average={average}
        highest={scores?.highest}
        lowest={scores?.lowest}
        passRate={passRate}
      />

      <ResultReviewGradeDistribution rows={allRows} marked={marked} />

      <ResultReviewTable
        loading={roster.isLoading}
        allCount={allRows.length}
        rows={visibleRows}
        total={total}
        marked={marked}
        filter={filter}
        search={search}
        onFilterChange={setFilter}
        onSearchChange={setSearch}
      />
    </div>
  );
}
