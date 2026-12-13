'use client';

import { useEffect, useState, type FormEvent } from 'react';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { toast } from 'sonner';
import { useSearchTerms } from '@/features/term/hooks/useSearchTerms';
import { useSearchAcademicSessions } from '@/features/academicSession/hooks/useSearchAcademicSessions';
import { useSearchClassRooms } from '@/features/classroom/hooks/useSearchClassRooms';
import { useSearchFeePayments } from '@/features/feePayment/hooks/useSearchFeePayments';
import { useFeePaymentSummary } from '@/features/feePayment/hooks/useFeePaymentSummary';
import { useRecordFeePayment } from '@/features/feePayment/hooks/useRecordFeePayment';
import { useFeeBalances, useStudentFeeBalance } from '@/features/feePayment/hooks/useFeeBalances';
import type { FeeBalance, FeeStatus } from '@/features/feePayment/types';
import { getErrorMessage } from '@/shared/utils/apiError';
import FeeBalancesTable from './FeeBalancesTable';
import FeeSetupModal from './FeeSetupModal';
import FeeManagementHeader from './FeeManagementHeader';
import FeeManagementStats from './FeeManagementStats';
import RecordFeePaymentForm from './RecordFeePaymentForm';
import FeeManagementFilters from './FeeManagementFilters';
import FeeManagementTable from './FeeManagementTable';
import FeeManagementPagination from './FeeManagementPagination';

const SORTABLE_FIELDS = new Set(['amount', 'paidOn', 'reference', 'createdAt', 'id']);

/** API responses mark every field optional; the child components need a real id. */
const hasId = <T extends { id?: number }>(item: T): item is T & { id: number } => item.id != null;

export default function FeeManagementScreen() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const page = Math.max(1, Number(searchParams.get('page')) || 1);
  const limit = Math.min(100, Math.max(5, Number(searchParams.get('limit')) || 10));
  const search = searchParams.get('q') || '';
  const sessionId = searchParams.get('sessionId') || '';
  const termId = searchParams.get('termId') || 'all';
  const classId = searchParams.get('classId') || '';
  const minPaidOn = searchParams.get('minPaidOn') || '';
  const maxPaidOn = searchParams.get('maxPaidOn') || '';
  const sortBy = searchParams.get('sortBy') || 'paidOn';
  const sortDirection = searchParams.get('sortDirection') || 'desc';

  const [showForm, setShowForm] = useState(false);
  const [showSetup, setShowSetup] = useState(false);
  const [view, setView] = useState<'payments' | 'balances'>('payments');
  const [statusFilter, setStatusFilter] = useState<'' | FeeStatus>('');
  const [studentId, setStudentId] = useState('');
  const [paymentTermId, setPaymentTermId] = useState('');
  const [amount, setAmount] = useState('');
  const [plan, setPlan] = useState(1);
  const [paidOn, setPaidOn] = useState(new Date().toISOString().slice(0, 10));
  const [reference, setReference] = useState('');

  const updateParams = (updates: Record<string, string | null>, resetPage = true) => {
    const params = new URLSearchParams(searchParams.toString());
    Object.entries(updates).forEach(([key, value]) => value ? params.set(key, value) : params.delete(key));
    if (resetPage) params.set('page', '1');
    router.replace(`${pathname}?${params.toString()}`, { scroll: false });
  };

  const sessions = useSearchAcademicSessions({ page: 1, limit: 200, sortBy: 'startDate', sortDirection: 'desc' });
  const terms = useSearchTerms({ page: 1, limit: 200 });
  const classrooms = useSearchClassRooms({ page: 1, limit: 200 });

  // Choose the current academic session by default. "all" is an explicit user selection.
  useEffect(() => {
    if (!searchParams.has('sessionId') && sessions.data?.data?.length) {
      const current = sessions.data.data.find(item => item.isCurrent);
      if (current?.id != null) updateParams({ sessionId: String(current.id) });
      else updateParams({ sessionId: 'all' });
    }
  // Deliberately run when the sessions list first becomes available.
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sessions.data]);

  const selectedSessionId = sessionId && sessionId !== 'all' ? Number(sessionId) : undefined;
  const availableTerms = (terms.data?.data ?? []).filter(term =>
    selectedSessionId == null || term.sessionId === selectedSessionId
  );

  // Default to the active term in the selected current session, unless "all" was chosen.
  useEffect(() => {
    if (sessionId && !searchParams.has('termId')) {
      const activeTerm = availableTerms.find(term => term.isActive);
      if (activeTerm?.id != null) updateParams({ termId: String(activeTerm.id) });
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sessionId, availableTerms.length]);

  const selectedTermId = termId !== 'all' ? Number(termId) : undefined;
  const selectedClassId = classId ? Number(classId) : undefined;
  const dateFilters = {
    minPaidOn: minPaidOn || undefined,
    maxPaidOn: maxPaidOn || undefined,
  };

  const payments = useSearchFeePayments({
    page, limit, search: search || undefined,
    termId: selectedTermId,
    sessionId: selectedSessionId,
    classId: selectedClassId,
    ...dateFilters,
    sortBy, sortDirection,
  });
  const summary = useFeePaymentSummary({
    termId: selectedTermId,
    sessionId: selectedSessionId,
    classId: selectedClassId,
    ...dateFilters,
  });
  // All-term payment totals can be aggregated, but paid/unpaid status is term-specific.
  // Use the active term (or first term in the selected session) for those status figures.
  const statusTermId = selectedTermId ?? availableTerms.find(term => term.isActive)?.id ?? availableTerms[0]?.id;
  const statusSummary = useFeePaymentSummary({ termId: statusTermId, classId: selectedClassId });
  const recordPayment = useRecordFeePayment();
  const balances = useFeeBalances({ termId: selectedTermId, classId: selectedClassId, status: statusFilter || undefined, q: search || undefined, page, limit });
  const formBalance = useStudentFeeBalance(studentId && paymentTermId ? Number(studentId) : undefined, paymentTermId ? Number(paymentTermId) : undefined);

  const rows = (payments.data?.data ?? []).filter(hasId);
  const total = payments.data?.total ?? 0;
  const totalPages = Math.max(1, payments.data?.totalPages ?? 1);
  const termsList = (terms.data?.data ?? []).filter(hasId).map(term => ({ ...term, name: term.name ?? 'Term' }));

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!studentId || !paymentTermId || !amount || Number(amount) <= 0) {
      toast.error('Select a student and term, then enter a valid amount.');
      return;
    }
    try {
      await recordPayment.mutateAsync({
        studentId: Number(studentId),
        termId: Number(paymentTermId),
        amount: Number(amount),
        instalments: plan,
        paidOn,
        reference: reference.trim() || `SCH-CASH-${Date.now()}`,
      });
      toast.success('Payment recorded. The balance has been updated.');
      setStudentId('');
      setPaymentTermId('');
      setAmount('');
      setPlan(1);
      setReference('');
      setShowForm(false);
    } catch (error) {
      toast.error(getErrorMessage(error, 'Could not record payment. Please try again.'));
    }
  };

  const toggleSort = (field: string) => {
    if (!SORTABLE_FIELDS.has(field)) return;
    const nextDirection = sortBy === field && sortDirection === 'asc' ? 'desc' : 'asc';
    updateParams({ sortBy: field, sortDirection: nextDirection });
  };

  const sessionOptions = (sessions.data?.data ?? [])
    .filter(item => item.id != null)
    .map(item => ({ id: item.id!, label: item.label || `Session ${item.id}` }));
  const termOptions = availableTerms
    .filter(item => item.id != null)
    .map(item => ({ id: item.id!, label: `${item.name || 'Term'}${item.sessionLabel ? ` · ${item.sessionLabel}` : ''}` }));
  const classOptions = (classrooms.data?.data ?? [])
    .filter(item => item.id != null)
    .map(item => ({ id: item.id!, label: `${item.name || item.level || 'Class'}${item.arm ? ` (${item.arm})` : ''}` }));

  return (
    <div className="min-h-full font-sans text-[#14213D]">
      <div className="space-y-4">
        <FeeManagementHeader showForm={showForm} onToggleForm={() => setShowForm(value => !value)} onSetFees={() => { const targetTermId = selectedTermId ?? availableTerms.find(term => term.isActive)?.id ?? availableTerms[0]?.id; if (targetTermId != null) { if (selectedTermId == null) updateParams({ termId: String(targetTermId) }); setShowSetup(true); } else toast.error('Create an academic term before setting fees.'); }} />

        <FeeManagementFilters
          total={total}
          search={search}
          sessionId={sessionId || 'all'}
          termId={termId}
          classId={classId}
          minPaidOn={minPaidOn}
          maxPaidOn={maxPaidOn}
          sessions={sessionOptions}
          terms={termOptions}
          classes={classOptions}
          onChange={updates => updateParams(updates)}
        />

        <FeeManagementStats
          collected={Number(summary.data?.collected ?? 0)}
          recorded={Number(summary.data?.payments ?? total)}
          studentsPaid={statusSummary.data?.studentsPaid}
          studentsUnpaid={statusSummary.data?.studentsUnpaid}
          studentsPartPaid={statusSummary.data?.studentsPartPaid}
          outstanding={statusSummary.data?.outstanding}
          studentsWithoutFee={statusSummary.data?.studentsWithoutFee}
          hasTerm={statusTermId != null}
        />

        {showForm && <RecordFeePaymentForm
          terms={termsList}
          studentId={studentId}
          termId={paymentTermId}
          amount={amount}
          paidOn={paidOn}
          reference={reference}
          isPending={recordPayment.isPending}
          balance={formBalance.data}
          balanceLoading={formBalance.isFetching}
          plan={plan}
          onPlanChange={(n) => { setPlan(n); const b = formBalance.data; if (b?.expected != null && b.plan == null) setAmount(String(n === 1 ? b.balance : Math.ceil(b.expected / 2))); }}
          onStudentChange={setStudentId}
          onTermChange={setPaymentTermId}
          onAmountChange={setAmount}
          onPaidOnChange={setPaidOn}
          onReferenceChange={setReference}
          onClose={() => setShowForm(false)}
          onSubmit={submit}
        />}

        <section className="overflow-hidden rounded-xl border border-[#E6E9F0] bg-white shadow-[0_2px_12px_rgba(20,33,61,0.04)]">
          <div className="flex items-center justify-between gap-3 border-b border-[#E6E9F0] px-4 pt-3">
            <div className="flex gap-1">
              {([['payments', 'Payments'], ['balances', 'Balances']] as const).map(([key, label]) => (
                <button key={key} type="button" onClick={() => setView(key)} className={`rounded-t-lg border-b-2 px-3 pb-2 text-[12px] font-bold transition ${view === key ? 'border-[#2F5BEA] text-[#2F5BEA]' : 'border-transparent text-[#8A94A6] hover:text-[#14213D]'}`}>{label}</button>
              ))}
            </div>
            {view === 'balances' && (
              <select aria-label="Payment status" value={statusFilter} onChange={e => { setStatusFilter(e.target.value as '' | FeeStatus); updateParams({}); }} className="mb-2 h-8 rounded-lg border border-[#E6E9F0] bg-white px-2.5 text-[12px] font-semibold text-[#14213D]">
                <option value="">All statuses</option><option value="PAID">Paid</option><option value="PART_PAID">Part paid</option><option value="UNPAID">Unpaid</option>
              </select>
            )}
          </div>
          {view === 'balances' ? <FeeBalancesTable
            rows={balances.data?.data ?? []}
            hasTerm={statusTermId != null}
            isPending={balances.isPending && selectedTermId != null}
            isError={balances.isError}
            onRecord={(row: FeeBalance) => { setStudentId(String(row.studentId)); setPaymentTermId(String(row.termId)); setAmount(''); setShowForm(true); }}
          /> : <FeeManagementTable
            rows={rows}
            terms={termsList}
            isPending={payments.isPending}
            isError={payments.isError}
            sortBy={sortBy}
            sortDirection={sortDirection}
            onSort={toggleSort}
          />}
          <FeeManagementPagination
            page={page}
            limit={limit}
            total={view === 'balances' ? balances.data?.total ?? 0 : total}
            totalPages={Math.max(1, view === 'balances' ? balances.data?.totalPages ?? 1 : totalPages)}
            isFetching={view === 'balances' ? balances.isFetching : payments.isFetching}
            onPageChange={nextPage => updateParams({ page: String(nextPage) }, false)}
            onLimitChange={nextLimit => updateParams({ limit: String(nextLimit) })}
          />
        </section>

        <p className="text-[10px] text-[#A0A8B6]">Fees collected and recorded follow every filter above. Paid and unpaid are worked out per term from the fees you set, so they follow the term and class only. A student who has paid part of the fee counts as unpaid until the balance is cleared.</p>
        {showSetup && selectedTermId != null && <FeeSetupModal termId={selectedTermId} termLabel={termOptions.find(t => t.id === selectedTermId)?.label ?? 'this term'} onClose={() => setShowSetup(false)} />}
      </div>
    </div>
  );
}
