'use client';

import { useMemo } from 'react';
import { useParams, useRouter, usePathname, useSearchParams } from 'next/navigation';
import { usePortalHistoryFor } from '@/features/portal/hooks/usePortalHistoryFor';
import { useSearchAcademicSessions } from '@/features/academicSession/hooks';
import { PanelState } from '../../shared/ui/Panel';
import { termLabel } from '../../shared/utils/format';
import StudentHeader from './StudentHeader';
import StudentSummary from './StudentSummary';
import PerformanceChart, { type TermPoint } from './PerformanceChart';
import TermBreakdown from './TermBreakdown';

export default function StudentDetailScreen() {
  const route = useParams<{ id: string }>();
  const id = Number(route.id);
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();

  const sessions = useSearchAcademicSessions({ page: 1, limit: 100 });
  const sessionList = sessions.data?.data ?? [];
  const sessionId = Number(params.get('sessionId')) || sessionList.find((s) => s.isCurrent)?.id;
  const term = params.get('term') || '';

  const query = usePortalHistoryFor(id, { sessionId, term: term || undefined });
  const data = query.data;
  const terms = useMemo(() => data?.terms ?? [], [data]);
  const subjectCount = terms.flatMap((t) => t.subjects ?? []).length;

  const chartData = useMemo<TermPoint[]>(
    () =>
      terms
        .map((t) => {
          const totals = (t.subjects ?? []).map((s) => s.total).filter((n): n is number => typeof n === 'number');
          const value = t.average ?? (totals.length ? totals.reduce((a, b) => a + b, 0) / totals.length : undefined);
          return value == null ? null : { term: termLabel(t.term), value: Number(value) };
        })
        .filter((point): point is TermPoint => point !== null),
    [terms],
  );

  const update = (key: 'sessionId' | 'term', value: string) => {
    const next = new URLSearchParams(params.toString());
    if (value) next.set(key, value);
    else next.delete(key);
    router.replace(`${pathname}?${next.toString()}`, { scroll: false });
  };

  return (
    <div className="min-h-full space-y-4 pb-10 font-sans text-slate-800">
      <StudentHeader
        name={data?.studentName}
        studentNo={data?.studentNo}
        fallbackId={id}
        sessionLabel={data?.sessionLabel || sessionList.find((s) => s.id === sessionId)?.label}
        sessionId={sessionId}
        sessions={sessionList.map((s) => ({ value: String(s.id), label: s.label ?? `Session ${s.id}` }))}
        term={term}
        terms={terms.map((t) => t.term).filter((t): t is string => Boolean(t))}
        onChange={update}
      />

      {query.isLoading && (
        <div className="rounded-xl border border-[#E6E9F0] bg-white pt-5">
          <PanelState kind="loading" rows={4} />
        </div>
      )}

      {query.error && (
        <p role="alert" className="rounded-lg bg-red-50 p-3 text-xs text-red-700">
          {(query.error as Error).message || 'Unable to load student results.'}
        </p>
      )}

      {data && (
        <>
          <StudentSummary
            average={data.average}
            subjects={subjectCount}
            position={terms[0]?.classPosition}
            classSize={terms[0]?.classSize}
          />

          {chartData.length > 1 && <PerformanceChart data={chartData} />}

          {terms.length === 0 ? (
            <div className="rounded-xl border border-[#E6E9F0] bg-white pt-5">
              <PanelState
                kind="empty"
                title="No result records"
                message="No result records are available for this student yet."
              />
            </div>
          ) : (
            terms.map((t, i) => <TermBreakdown key={`${t.term}-${i}`} term={t} />)
          )}
        </>
      )}
    </div>
  );
}
