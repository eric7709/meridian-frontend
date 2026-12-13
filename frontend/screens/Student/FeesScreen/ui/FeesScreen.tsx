'use client';

import { useMemo, useState } from 'react';
import { usePortalFees } from '@/features/portal/hooks/usePortalFees';
import { usePortalMe } from '@/features/portal/hooks/usePortalMe';
import { useStudentFeeBalance } from '@/features/feePayment/hooks/useFeeBalances';
import { useSearchAcademicSessions } from '@/features/academicSession/hooks/useSearchAcademicSessions';
import { useSearchTerms } from '@/features/term/hooks/useSearchTerms';
import FeesHeader from './FeesHeader';
import FeesFilters, { type TermChip } from './FeesFilters';
import FeesSummaryCards from './FeesSummaryCards';
import PayOnlineCard from './PayOnlineCard';
import FeePaymentHistoryTable from './FeePaymentHistoryTable';

const TERM_ORDER: Record<string, number> = { FIRST: 1, SECOND: 2, THIRD: 3 };
const termName = (name?: string) => (name ? `${name.charAt(0)}${name.slice(1).toLowerCase()} Term` : 'Term');

export default function FeesScreen() {
  const me = usePortalMe();
  const fees = usePortalFees();
  const sessions = useSearchAcademicSessions({ page: 1, limit: 100, sortBy: 'startDate', sortDirection: 'desc' });
  const terms = useSearchTerms({ page: 1, limit: 100 });

  const sessionList = sessions.data?.data ?? [];
  const termList = terms.data?.data ?? [];

  // Session defaults to the current one until the student picks something else.
  const [pickedSession, setPickedSession] = useState<string | null>(null);
  const [termId, setTermId] = useState<string>('all');
  const defaultSession = sessionList.find((s) => s.isCurrent)?.id ?? sessionList[0]?.id;
  const sessionId = pickedSession ?? (defaultSession != null ? String(defaultSession) : 'all');

  const sessionTerms = useMemo(
    () => termList
      .filter((t) => sessionId === 'all' || String(t.sessionId) === sessionId)
      .sort((a, b) => (a.sessionId ?? 0) - (b.sessionId ?? 0) || (TERM_ORDER[a.name ?? ''] ?? 9) - (TERM_ORDER[b.name ?? ''] ?? 9)),
    [termList, sessionId],
  );

  const termLabels = useMemo(() => {
    const sessionLabel = new Map<number | undefined, string | undefined>();
    sessionList.forEach((s) => sessionLabel.set(s.id, s.label));
    const map = new Map<number | undefined, { term: string; session: string }>();
    termList.forEach((t) => map.set(t.id, { term: termName(t.name), session: t.sessionLabel ?? sessionLabel.get(t.sessionId) ?? '' }));
    return map;
  }, [termList, sessionList]);

  const payments = useMemo(
    () => (fees.data ?? []).filter((p) => p.termId != null
      && sessionTerms.some((t) => t.id === p.termId)
      && (termId === 'all' || String(p.termId) === termId)),
    [fees.data, sessionTerms, termId],
  );
  const totalPaid = useMemo(() => payments.reduce((sum, p) => sum + Number(p.amount ?? 0), 0), [payments]);

  // The balance belongs to one term: the chosen one, otherwise the active term of the chosen session.
  const balanceTermId = termId !== 'all' ? Number(termId) : sessionTerms.find((t) => t.isActive)?.id;
  const balanceQuery = useStudentFeeBalance(0, balanceTermId);
  const balance = balanceQuery.data && balanceQuery.data.expected != null && sessionTerms.some((t) => t.id === balanceQuery.data?.termId)
    ? balanceQuery.data
    : null;
  const balanceTerm = balance ? termList.find((t) => t.id === balance.termId) : undefined;

  const chips: TermChip[] = sessionTerms.map((t) => ({ id: String(t.id), label: termName(t.name) }));
  const selectedSession = sessionList.find((s) => String(s.id) === sessionId);
  const scopeLabel = `${termId === 'all' ? 'All terms' : termName(termList.find((t) => String(t.id) === termId)?.name)} · ${sessionId === 'all' ? 'All sessions' : selectedSession?.label ?? ''}`;

  return (
    <div className="space-y-5 text-slate-800">
      <FeesHeader studentName={me.data?.userFullName} studentNo={me.data?.studentNo} className={me.data?.currentClassName} />

      <FeesFilters
        sessions={sessionList.map((s) => ({ id: String(s.id), label: s.label ?? `Session ${s.id}`, isCurrent: Boolean(s.isCurrent) }))}
        sessionId={sessionId}
        onSessionChange={(value) => { setPickedSession(value); setTermId('all'); }}
        terms={chips}
        termId={termId}
        onTermChange={setTermId}
      />

      <FeesSummaryCards
        scopeLabel={scopeLabel}
        expected={balance?.expected ?? null}
        paid={balance ? Number(balance.paid ?? 0) : totalPaid}
        balance={balance ? Number(balance.balance ?? 0) : null}
        paymentCount={payments.length}
        termLabel={balanceTerm ? `${termName(balanceTerm.name)}` : undefined}
      />

      {balance && balanceTerm?.isActive && <PayOnlineCard balance={balance} />}
      {balance && !balanceTerm?.isActive && (balance.balance ?? 0) > 0 && (
        <p className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-xs text-amber-800">
          Online payment is only open for the current term. Please contact the school bursary about this balance.
        </p>
      )}
      {!balance && !balanceQuery.isPending && (
        <p className="rounded-xl border border-[#E6E9F0] bg-white p-4 text-xs text-[#8A94A6]">
          No fee balance is available for this selection. Pick the current term to see what you owe and to pay online.
        </p>
      )}

      <FeePaymentHistoryTable
        payments={payments}
        termLabels={termLabels}
        isPending={fees.isPending || terms.isPending || sessions.isPending}
        isError={fees.isError}
        scopeLabel={scopeLabel}
      />
    </div>
  );
}
