'use client';

import { useState } from 'react';
import { ChevronLeft, ChevronRight, Loader2 } from 'lucide-react';
import { toast } from 'sonner';
import {
  sectionLabel,
  useAssignPrefect,
  usePrefectCandidates,
  type PrefectCandidate,
  type PrefectPostResponse,
} from '@/features/prefect';
import Modal from '@/shared/ui/Modal';
import SearchInput from '@/shared/ui/SearchInput';
import PrefectMark from '@/shared/prefect/ui/PrefectMark';
import { getErrorMessage } from '@/shared/utils/apiError';
import { getInitials } from '@/shared/layout/utils/userDisplay';

const PAGE_SIZE = 8;

/** Lists every student who can hold the post; picking one assigns them straight away. */
export default function AssignPrefectModal({ post, onClose }: { post: PrefectPostResponse; onClose: () => void }) {
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [pendingId, setPendingId] = useState<number | 'clear' | null>(null);

  const candidates = usePrefectCandidates(post.id, { search: search || undefined, page, limit: PAGE_SIZE });
  const assign = useAssignPrefect();
  const rows = candidates.data?.data ?? [];
  const totalPages = candidates.data?.totalPages ?? 1;
  const editing = post.studentId != null;

  const run = async (studentId: number | null, pending: number | 'clear', success: string) => {
    setPendingId(pending);
    try {
      await assign.mutateAsync({ postId: post.id, studentId });
      toast.success(success);
      onClose();
    } catch (error) {
      toast.error(getErrorMessage(error, 'Could not save this change.'));
    } finally {
      setPendingId(null);
    }
  };

  const choose = (student: PrefectCandidate) => run(student.id, student.id, `${student.fullName} is now ${post.title}.`);
  const clear = () => run(null, 'clear', `${post.title} is now vacant.`);

  return (
    <Modal
      size="lg"
      title={`${editing ? 'Change' : 'Assign'} ${post.title}`}
      description={`Active ${sectionLabel(post.section).toLowerCase()} students this session. A student can hold only one post.`}
      onClose={onClose}
      footer={
        <>
          {editing && (
            <button
              type="button"
              onClick={clear}
              disabled={pendingId !== null}
              className="mr-auto inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-[#F4C7C3] bg-white px-3.5 py-2 text-[12px] font-semibold text-[#B42318] transition hover:bg-[#FDECEA] disabled:opacity-50"
            >
              {pendingId === 'clear' && <Loader2 size={13} className="animate-spin" aria-hidden="true" />}
              Remove {post.studentName ?? 'current holder'}
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            className="cursor-pointer rounded-lg border border-[#E6E9F0] bg-white px-3.5 py-2 text-[12px] font-semibold text-[#14213D] transition hover:bg-slate-50"
          >
            Close
          </button>
        </>
      }
    >
      <div className="space-y-3">
        <SearchInput
          value={search}
          onChange={(value) => {
            setSearch(value);
            setPage(1);
          }}
          placeholder="Search name or student number…"
          label={`Search students for ${post.title}`}
          className="w-full"
        />

        {candidates.isPending ? (
          <p role="status" className="py-8 text-center text-[13px] text-[#5B6475]">Loading students…</p>
        ) : candidates.isError ? (
          <div role="alert" className="py-8 text-center text-[13px] text-red-600">
            <p>{getErrorMessage(candidates.error, 'Students could not be loaded.')}</p>
            <button type="button" onClick={() => void candidates.refetch()} className="mt-1 cursor-pointer font-bold underline">Retry</button>
          </div>
        ) : rows.length === 0 ? (
          <p className="py-8 text-center text-[13px] text-slate-500">
            {search ? 'No students match your search.' : `No active ${sectionLabel(post.section).toLowerCase()} students are enrolled this session.`}
          </p>
        ) : (
          <ul className="divide-y divide-[#F0F2F5] rounded-lg border border-[#E6E9F0]">
            {rows.map((student) => {
              const current = student.id === post.studentId;
              const blocked = Boolean(student.heldPost) && !current;
              return (
                <li key={student.id} className={`flex items-center gap-3 px-3 py-2.5 ${current ? 'bg-[#F4F8FF]' : ''}`}>
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#EEF2FF] text-[11px] font-bold text-[#2F5BEA]">
                    {getInitials(student.fullName)}
                  </span>

                  <div className="min-w-0 flex-1">
                    <p className="truncate text-[13px] font-semibold text-[#14213D]">{student.fullName}</p>
                    <p className="truncate text-[11px] text-[#8A94A6]">
                      {[student.studentNo, student.className].filter(Boolean).join(' · ') || '—'}
                    </p>
                  </div>

                  {current ? (
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#E6F6F1] px-2.5 py-1 text-[11px] font-bold text-[#12805C]">
                      <PrefectMark title={post.title} size={12} color="#12805C" /> Current
                    </span>
                  ) : blocked ? (
                    <span className="max-w-[150px] truncate text-right text-[11px] font-medium text-[#8A94A6]" title={`Already holds ${student.heldPost}`}>
                      Holds {student.heldPost}
                    </span>
                  ) : (
                    <button
                      type="button"
                      onClick={() => void choose(student)}
                      disabled={pendingId !== null}
                      className="inline-flex h-8 min-w-[72px] cursor-pointer items-center justify-center gap-1.5 rounded-lg bg-[#2F5BEA] px-3 text-[12px] font-bold text-white transition hover:bg-[#2549C4] disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      {pendingId === student.id ? <Loader2 size={13} className="animate-spin" aria-hidden="true" /> : 'Assign'}
                    </button>
                  )}
                </li>
              );
            })}
          </ul>
        )}

        {(candidates.data?.total ?? 0) > 0 && (
          <div className="flex items-center justify-between text-[12px] text-[#5B6475]">
            <span>
              {candidates.data?.total} {candidates.data?.total === 1 ? 'student' : 'students'}
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                disabled={page <= 1}
                aria-label="Previous page"
                className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-md border border-[#E6E9F0] bg-white hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <ChevronLeft size={14} />
              </button>
              <span>Page {page} of {Math.max(totalPages, 1)}</span>
              <button
                type="button"
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                disabled={page >= totalPages}
                aria-label="Next page"
                className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-md border border-[#E6E9F0] bg-white hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <ChevronRight size={14} />
              </button>
            </div>
          </div>
        )}
      </div>
    </Modal>
  );
}
