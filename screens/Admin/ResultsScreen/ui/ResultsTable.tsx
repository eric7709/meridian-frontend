'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter, usePathname, useSearchParams } from 'next/navigation';
import { Eye, Check, X, Download, MoreVertical, ChevronDown, ChevronUp, ChevronsUpDown } from 'lucide-react';

const dummyResults = [
  { id: 'RES-091', subject: 'Mathematics', class: 'SS2 A', teacher: 'Mr. Adeyemi', students: 38, submittedOn: '12 Oct 2026', status: 'Pending' },
  { id: 'RES-092', subject: 'English Language', class: 'SS2 A', teacher: 'Mrs. Belo', students: 38, submittedOn: '12 Oct 2026', status: 'Approved' },
  { id: 'RES-093', subject: 'Physics', class: 'SS2 B', teacher: 'Mr. Eze', students: 41, submittedOn: '13 Oct 2026', status: 'Approved' },
  { id: 'RES-094', subject: 'Chemistry', class: 'SS1 A', teacher: 'Ms. Nwosu', students: 35, submittedOn: '13 Oct 2026', status: 'Rejected' },
  { id: 'RES-095', subject: 'Biology', class: 'SS1 B', teacher: 'Mrs. Okoro', students: 32, submittedOn: '14 Oct 2026', status: 'Pending' },
  { id: 'RES-096', subject: 'Economics', class: 'SS2 B', teacher: 'Mr. Ibrahim', students: 40, submittedOn: '14 Oct 2026', status: 'Approved' },
];

const getStatusColor = (status: string) => {
  switch (status) {
    case 'Approved': return 'bg-[#E8F5E9] text-[#2E7D32]';
    case 'Pending': return 'bg-[#FFF8E1] text-[#F57F17]';
    case 'Rejected': return 'bg-[#FFEBEE] text-[#C62828]';
    default: return 'bg-slate-100 text-slate-600';
  }
};

type ActionType = 'approve' | 'reject';
interface MenuState { id: string; status: string; top: number; right: number }
interface ActionState { id: string; type: ActionType }

export default function ResultsTable() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [menu, setMenu] = useState<MenuState | null>(null);
  const [action, setAction] = useState<ActionState | null>(null);

  const currentSort = searchParams.get('sort') || 'submittedOn';
  const currentOrder = searchParams.get('order') || 'desc';

  const handleSortClick = (column: string) => {
    const params = new URLSearchParams(searchParams.toString());
    const newOrder = currentSort === column && currentOrder === 'asc' ? 'desc' : 'asc';
    params.set('sort', column);
    params.set('order', newOrder);
    router.replace(`${pathname}?${params.toString()}`, { scroll: false });
  };

  useEffect(() => {
    if (!menu) return;
    const close = () => setMenu(null);
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && close();
    document.addEventListener('keydown', onKey);
    window.addEventListener('scroll', close, true);
    window.addEventListener('resize', close);
    return () => {
      document.removeEventListener('keydown', onKey);
      window.removeEventListener('scroll', close, true);
      window.removeEventListener('resize', close);
    };
  }, [menu]);

  const openMenu = (e: React.MouseEvent<HTMLButtonElement>, id: string, status: string) => {
    if (menu?.id === id) return setMenu(null);
    const rect = e.currentTarget.getBoundingClientRect();
    setMenu({ id, status, top: rect.bottom + 4, right: window.innerWidth - rect.right });
  };

  const startAction = (type: ActionType) => {
    if (!menu) return;
    setAction({ id: menu.id, type });
    setMenu(null);
  };

  const handleDownload = (id: string) => {
    // TODO: download result
    console.log('download', id);
    setMenu(null);
  };

  const handleApprove = (id: string) => {
    // TODO: call approve mutation
    console.log('approve', id);
    setAction(null);
  };

  const handleReject = (id: string, reason: string) => {
    // TODO: call reject mutation with { id, reason }
    console.log('reject', id, reason);
    setAction(null);
  };

  const SortIcon = ({ column }: { column: string }) => {
    if (currentSort === column) {
      return currentOrder === 'asc'
        ? <ChevronUp size={12} className="text-[#2F5BEA]" />
        : <ChevronDown size={12} className="text-[#2F5BEA]" />;
    }
    return <ChevronsUpDown size={12} className="text-[#C9D1E3] transition-colors group-hover:text-[#8A94A6]" />;
  };

  return (
    <>
      <div className="overflow-x-auto">
        <table className="w-full text-left text-[13px] text-[#5B6475]">
          <thead className="border-b border-[#E6E9F0] bg-white text-[10px] font-bold uppercase tracking-wider text-[#8A94A6]">
            <tr>
              <th onClick={() => handleSortClick('subject')} className="group cursor-pointer px-5 py-3 hover:text-[#14213D]">
                <div className="flex items-center gap-1.5">Subject <SortIcon column="subject" /></div>
              </th>
              <th onClick={() => handleSortClick('teacher')} className="group cursor-pointer px-3 py-3 hover:text-[#14213D]">
                <div className="flex items-center gap-1.5">Teacher <SortIcon column="teacher" /></div>
              </th>
              <th className="px-3 py-3 text-center">Students</th>
              <th onClick={() => handleSortClick('submittedOn')} className="group cursor-pointer px-3 py-3 hover:text-[#14213D]">
                <div className="flex items-center gap-1.5">Submitted On <SortIcon column="submittedOn" /></div>
              </th>
              <th onClick={() => handleSortClick('status')} className="group cursor-pointer px-3 py-3 text-center hover:text-[#14213D]">
                <div className="flex items-center justify-center gap-1.5">Status <SortIcon column="status" /></div>
              </th>
              <th className="px-5 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#F0F2F5]">
            {dummyResults.map((row) => (
              <tr key={row.id} className="transition hover:bg-slate-50/50">
                <td className="px-5 py-3">
                  <div className="font-bold text-[#14213D]">{row.subject}</div>
                  <div className="text-[11px] text-[#8A94A6]">{row.class}</div>
                </td>
                <td className="px-3 py-3 text-[12px] font-medium">{row.teacher}</td>
                <td className="px-3 py-3 text-center font-semibold">{row.students}</td>
                <td className="px-3 py-3 text-[12px]">{row.submittedOn}</td>
                <td className="px-3 py-3 text-center">
                  <span className={`inline-flex items-center justify-center rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide ${getStatusColor(row.status)}`}>
                    {row.status}
                  </span>
                </td>
                <td className="px-5 py-3 text-right">
                  <div className="flex items-center justify-end gap-1.5">
                    <Link
                      href={`/admin/results/review/${row.id}`}
                      className="flex h-7 items-center gap-1 rounded border border-[#E6E9F0] bg-white px-2 text-[11px] font-semibold text-[#5B6475] transition hover:bg-slate-50 hover:text-[#14213D]"
                    >
                      <Eye size={12} />
                      View
                    </Link>

                    <button
                      onClick={(e) => openMenu(e, row.id, row.status)}
                      aria-haspopup="menu"
                      aria-expanded={menu?.id === row.id}
                      className="flex h-7 w-7 items-center justify-center rounded text-[#5B6475] transition-colors hover:bg-[#F4F5F7]"
                    >
                      <MoreVertical size={16} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {menu && (
        <>
          <div className="fixed inset-0 z-40" onClick={() => setMenu(null)} aria-hidden="true" />
          <div
            role="menu"
            style={{ top: menu.top, right: menu.right }}
            className="fixed z-50 w-40 overflow-hidden rounded-lg border border-[#E6E9F0] bg-white py-1 shadow-lg"
          >
            <button
              role="menuitem"
              onClick={() => handleDownload(menu.id)}
              className="flex w-full items-center gap-2 px-3 py-2 text-left text-[12px] font-semibold text-[#5B6475] hover:bg-[#F4F5F7]"
            >
              <Download size={14} />
              Download
            </button>

            {menu.status === 'Pending' && (
              <>
                <div className="my-1 h-px bg-[#F0F2F5]" />
                <button
                  role="menuitem"
                  onClick={() => startAction('approve')}
                  className="flex w-full items-center gap-2 px-3 py-2 text-left text-[12px] font-semibold text-[#2E7D32] hover:bg-[#E8F5E9]"
                >
                  <Check size={14} />
                  Approve
                </button>
                <button
                  role="menuitem"
                  onClick={() => startAction('reject')}
                  className="flex w-full items-center gap-2 px-3 py-2 text-left text-[12px] font-semibold text-[#C62828] hover:bg-[#FFEBEE]"
                >
                  <X size={14} />
                  Reject
                </button>
              </>
            )}
          </div>
        </>
      )}

      {action?.type === 'approve' && (
        <ApproveModal onClose={() => setAction(null)} onConfirm={() => handleApprove(action.id)} />
      )}
      {action?.type === 'reject' && (
        <RejectModal onClose={() => setAction(null)} onConfirm={(reason) => handleReject(action.id, reason)} />
      )}
    </>
  );
}

function ModalShell({ onClose, children }: { onClose: () => void; children: React.ReactNode }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-[#14213D]/50" onClick={onClose} aria-hidden="true" />
      <div
        role="dialog"
        aria-modal="true"
        className="relative w-full max-w-md rounded-xl border border-[#E6E9F0] bg-white p-5 shadow-xl"
      >
        {children}
      </div>
    </div>
  );
}

function ApproveModal({ onClose, onConfirm }: { onClose: () => void; onConfirm: () => void }) {
  return (
    <ModalShell onClose={onClose}>
      <h3 className="text-[14px] font-bold text-[#14213D]">Approve result</h3>
      <p className="mt-1 text-[12px] text-[#5B6475]">
        This marks the result as approved and makes it visible to students.
      </p>
      <div className="mt-4 flex justify-end gap-2">
        <button
          onClick={onClose}
          className="h-8 rounded border border-[#E6E9F0] bg-white px-3 text-[12px] font-semibold text-[#5B6475] hover:bg-slate-50"
        >
          Cancel
        </button>
        <button
          onClick={onConfirm}
          autoFocus
          className="h-8 rounded bg-[#2E7D32] px-3 text-[12px] font-semibold text-white transition hover:bg-[#1B5E20]"
        >
          Approve
        </button>
      </div>
    </ModalShell>
  );
}

function RejectModal({ onClose, onConfirm }: { onClose: () => void; onConfirm: (reason: string) => void }) {
  const [reason, setReason] = useState('');
  const trimmed = reason.trim();

  return (
    <ModalShell onClose={onClose}>
      <h3 className="text-[14px] font-bold text-[#14213D]">Reject result</h3>
      <p className="mt-1 text-[12px] text-[#5B6475]">
        Give the teacher a reason so they know what to fix.
      </p>

      <textarea
        autoFocus
        value={reason}
        onChange={(e) => setReason(e.target.value)}
        rows={4}
        maxLength={500}
        placeholder="Reason for rejection..."
        className="mt-3 w-full resize-none rounded-lg border border-[#E6E9F0] p-3 text-[12px] text-[#14213D] outline-none focus:border-[#2F5BEA]"
      />

      <div className="mt-4 flex justify-end gap-2">
        <button
          onClick={onClose}
          className="h-8 rounded border border-[#E6E9F0] bg-white px-3 text-[12px] font-semibold text-[#5B6475] hover:bg-slate-50"
        >
          Cancel
        </button>
        <button
          onClick={() => onConfirm(trimmed)}
          disabled={!trimmed}
          className="h-8 rounded bg-[#C62828] px-3 text-[12px] font-semibold text-white transition hover:bg-[#B71C1C] disabled:cursor-not-allowed disabled:opacity-50"
        >
          Reject
        </button>
      </div>
    </ModalShell>
  );
}