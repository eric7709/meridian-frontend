'use client';

import { useMemo, useState } from 'react';
import { useSearchAcademicSessions } from '@/features/academicSession/hooks/useSearchAcademicSessions';
import { useSearchTerms } from '@/features/term/hooks/useSearchTerms';
import type { DashboardFilters } from '@/features/dashboard/types';

/** The explicit "everything" choice for session and term. */
export const ALL = 'all';

const TERM_ORDER: Record<string, number> = { FIRST: 1, SECOND: 2, THIRD: 3 };

export const termLabel = (name?: string): string =>
  name === 'FIRST' ? 'First Term' : name === 'SECOND' ? 'Second Term' : name === 'THIRD' ? 'Third Term' : 'Term';

export interface FilterOption {
  value: string;
  label: string;
}

/** `2026-01-05` → `5 Jan 2026`, without a timezone shift. */
const formatDay = (iso: string): string => {
  const [y, m, d] = iso.split('-').map(Number);
  if (!y || !m || !d) return iso;
  return new Date(y, m - 1, d).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
};

const same = (a: DashboardFilters, b: DashboardFilters | null) =>
  !!b && a.sessionId === b.sessionId && a.termId === b.termId && a.from === b.from && a.to === b.to;

/**
 * State behind the dashboard's Session / Term / date-range filter.
 *
 * The first load defaults to the current session and its active term, which is what the dashboard
 * showed before it had filters. `filters` stays null until those are known, so nothing is fetched for
 * the wrong period first. Picking "All sessions" / "All terms" is an explicit choice, not a default.
 */
export function useDashboardFilters() {
  const sessionsQuery = useSearchAcademicSessions({ page: 1, limit: 200, sortBy: 'startDate', sortDirection: 'desc' });
  const termsQuery = useSearchTerms({ page: 1, limit: 200 });
  const sessionRows = sessionsQuery.data?.data;
  const termRows = termsQuery.data?.data;

  const lookupFailed = sessionsQuery.isError || termsQuery.isError;
  const lookupsReady = sessionsQuery.isSuccess && termsQuery.isSuccess;

  const defaults = useMemo<DashboardFilters | null>(() => {
    const everything: DashboardFilters = { sessionId: ALL, termId: ALL, from: '', to: '' };
    if (lookupFailed) return everything; // still show the dashboard, just unscoped
    if (!lookupsReady) return null;
    const session = (sessionRows ?? []).find((item) => item.isCurrent);
    if (session?.id == null) return everything;
    const term = (termRows ?? []).find((item) => item.isActive && item.sessionId === session.id);
    return { sessionId: String(session.id), termId: term?.id != null ? String(term.id) : ALL, from: '', to: '' };
  }, [lookupFailed, lookupsReady, sessionRows, termRows]);

  // null until the admin touches a control; then it overrides the defaults
  const [custom, setCustom] = useState<DashboardFilters | null>(null);
  const filters = custom ?? defaults;

  const sessionOptions = useMemo<FilterOption[]>(
    () => [
      { value: ALL, label: 'All sessions' },
      ...(sessionRows ?? [])
        .filter((item) => item.id != null)
        .map((item) => ({ value: String(item.id), label: `${item.label ?? 'Session'}${item.isCurrent ? ' (current)' : ''}` })),
    ],
    [sessionRows],
  );

  const termOptions = useMemo<FilterOption[]>(() => {
    const allSessions = filters?.sessionId === ALL;
    const sessionIndex = new Map((sessionRows ?? []).map((item, index) => [item.id, index]));
    const sessionLabels = new Map((sessionRows ?? []).map((item) => [item.id, item.label]));
    const pool = (termRows ?? []).filter((item) => item.id != null && (allSessions || String(item.sessionId) === filters?.sessionId));
    const ordered = [...pool].sort(
      (a, b) =>
        (sessionIndex.get(a.sessionId) ?? 0) - (sessionIndex.get(b.sessionId) ?? 0) ||
        (TERM_ORDER[a.name ?? ''] ?? 9) - (TERM_ORDER[b.name ?? ''] ?? 9),
    );
    return [
      { value: ALL, label: 'All terms' },
      ...ordered.map((item) => ({
        value: String(item.id),
        // with every session listed, say which session a term belongs to
        label: allSessions
          ? `${termLabel(item.name)} · ${item.sessionLabel ?? sessionLabels.get(item.sessionId) ?? ''}`
          : `${termLabel(item.name)}${item.isActive ? ' (active)' : ''}`,
      })),
    ];
  }, [termRows, sessionRows, filters?.sessionId]);

  const update = (patch: Partial<DashboardFilters>) => {
    if (!filters) return;
    setCustom({ ...filters, ...patch });
  };

  /** Changing the session clears the term: terms belong to one session. */
  const setSession = (sessionId: string) => update({ sessionId, termId: ALL });

  /** Picking a term while on "All sessions" also narrows the session to the term's own. */
  const setTerm = (termId: string) => {
    if (termId === ALL) return update({ termId });
    const term = (termRows ?? []).find((item) => String(item.id) === termId);
    update({ termId, sessionId: term?.sessionId != null ? String(term.sessionId) : filters?.sessionId });
  };

  // keep the range valid: an end before the start is pulled to match
  const setFrom = (from: string) => update(filters && from && filters.to && from > filters.to ? { from, to: from } : { from });
  const setTo = (to: string) => update(filters && to && filters.from && to < filters.from ? { to, from: to } : { to });
  const clearDates = () => update({ from: '', to: '' });
  const reset = () => setCustom(null);

  const sessionText =
    !filters || filters.sessionId === ALL
      ? 'All sessions'
      : ((sessionRows ?? []).find((item) => String(item.id) === filters.sessionId)?.label ?? 'Session');
  const termText =
    !filters || filters.termId === ALL
      ? 'All terms'
      : termLabel((termRows ?? []).find((item) => String(item.id) === filters.termId)?.name);
  const dateText = !filters
    ? ''
    : filters.from && filters.to
      ? `${formatDay(filters.from)} – ${formatDay(filters.to)}`
      : filters.from
        ? `From ${formatDay(filters.from)}`
        : filters.to
          ? `Until ${formatDay(filters.to)}`
          : '';

  const sessionYear = filters && filters.sessionId !== ALL ? Number.parseInt(sessionText.slice(0, 4), 10) : NaN;

  return {
    filters,
    /** false until the current session/term are known, so nothing is fetched for the wrong period */
    ready: filters !== null,
    loadingOptions: !lookupFailed && !lookupsReady,
    sessionOptions,
    termOptions,
    setSession,
    setTerm,
    setFrom,
    setTo,
    clearDates,
    reset,
    isDefault: filters ? same(filters, defaults) : true,
    hasDates: !!filters && (!!filters.from || !!filters.to),
    sessionText,
    termText,
    dateText,
    /** starting year of the chosen session ("2026/2027" → 2026), for the enrollment chart */
    highlightYear: Number.isNaN(sessionYear) ? null : sessionYear,
  };
}

export type DashboardFilterControls = ReturnType<typeof useDashboardFilters>;
