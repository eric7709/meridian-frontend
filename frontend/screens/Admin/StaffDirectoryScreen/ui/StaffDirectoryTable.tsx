'use client';

import { useRouter } from 'next/navigation';
import { Pencil, Trash2, UserCheck, UserX } from 'lucide-react';

import type { StaffResponse } from '@/features/staff/types';

const formatStaffNo = (value?: string) => value ? value.replaceAll('/', '') : '—';

const label = (value?: string) => value ? value.toLowerCase().replaceAll('_', ' ').replace(/\b\w/g, (letter) => letter.toUpperCase()) : '—';

const ICON_BUTTON = 'inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border bg-white transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2F5BEA]/40';
const COLUMNS = 7;

interface StaffDirectoryTableProps {
  staff: StaffResponse[];
  isLoading: boolean;
  isError: boolean;
  /** The signed-in user's id: you can't deactivate or delete yourself. */
  currentUserId?: number;
  onEdit: (row: StaffResponse) => void;
  onToggleStatus: (row: StaffResponse) => void;
  onDelete: (row: StaffResponse) => void;
}

export default function StaffDirectoryTable({ staff, isLoading, isError, currentUserId, onEdit, onToggleStatus, onDelete }: StaffDirectoryTableProps) {
  const router = useRouter();
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left text-[13px] text-[#5B6475]">
        <thead className="border-b border-[#E6E9F0] bg-white text-[10px] font-bold uppercase tracking-wider text-[#8A94A6]">
          <tr>
            <th className="px-5 py-3">Name</th>
            <th className="px-3 py-3">Staff ID</th>
            <th className="px-3 py-3">Role</th>
            <th className="px-3 py-3">Department</th>
            <th className="px-3 py-3">Email Address</th>
            <th className="px-3 py-3">Employment</th>
            <th className="px-5 py-3 text-right">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-[#F0F2F5]">
          {isLoading ? (
            <tr><td colSpan={COLUMNS} className="p-8 text-center">Loading staff…</td></tr>
          ) : isError ? (
            <tr><td colSpan={COLUMNS} role="alert" className="p-8 text-center text-red-600">Staff could not be loaded.</td></tr>
          ) : !staff.length ? (
            <tr><td colSpan={COLUMNS} className="p-8 text-center text-slate-500">No staff members match these filters.</td></tr>
          ) : staff.map((row) => {
            const deactivated = row.userActive === false;
            const isSelf = currentUserId != null && row.userId === currentUserId;
            const name = row.userFullName ?? 'Unnamed staff member';
            return (
              <tr key={row.id} onClick={() => row.id != null && router.push(`/admin/staff/${row.id}`)} className="cursor-pointer transition hover:bg-[#F7F9FF]">
                <td className="px-5 py-3 font-semibold text-[#14213D]">
                  <div className="flex items-center gap-2">
                    <button type="button" className={`cursor-pointer text-left hover:text-[#2F5BEA] ${deactivated ? 'text-[#8A94A6]' : ''}`} onClick={(event) => { event.stopPropagation(); if (row.id != null) router.push(`/admin/staff/${row.id}`); }}>{name}</button>
                    {deactivated && <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-bold uppercase text-slate-500">Deactivated</span>}
                  </div>
                </td>
                <td className="px-3 py-3 text-[12px]">{formatStaffNo(row.staffNo)}</td>
                <td className="px-3 py-3">{label(row.staffRole)}</td>
                <td className="px-3 py-3">{row.departmentName ?? '—'}</td>
                <td className="px-3 py-3">{row.userEmail ?? '—'}</td>
                <td className="px-3 py-3">{label(row.employmentType)}</td>
                <td className="px-5 py-3" onClick={(event) => event.stopPropagation()}>
                  <div className="flex items-center justify-end gap-2">
                    <button type="button" onClick={() => onEdit(row)} aria-label={`Edit ${name}`} title="Edit staff" className={`${ICON_BUTTON} border-[#E6E9F0] text-[#2F5BEA] hover:bg-[#EEF2FF]`}>
                      <Pencil size={14} aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onToggleStatus(row)}
                      disabled={isSelf}
                      aria-label={deactivated ? `Activate ${name}` : `Deactivate ${name}`}
                      title={isSelf ? "You can't deactivate your own account" : deactivated ? 'Activate staff' : 'Deactivate staff'}
                      className={`${ICON_BUTTON} disabled:cursor-not-allowed disabled:opacity-40 ${deactivated ? 'border-[#BFE5D3] text-[#12805C] hover:bg-[#E6F6F1]' : 'border-[#F3D9A4] text-[#B26A00] hover:bg-[#FFF4E0]'}`}
                    >
                      {deactivated ? <UserCheck size={14} aria-hidden="true" /> : <UserX size={14} aria-hidden="true" />}
                    </button>
                    <button
                      type="button"
                      onClick={() => onDelete(row)}
                      disabled={isSelf}
                      aria-label={`Delete ${name}`}
                      title={isSelf ? "You can't delete your own account" : 'Delete staff'}
                      className={`${ICON_BUTTON} border-[#F4C7C3] text-[#B42318] hover:bg-[#FDECEA] disabled:cursor-not-allowed disabled:opacity-40`}
                    >
                      <Trash2 size={14} aria-hidden="true" />
                    </button>
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
