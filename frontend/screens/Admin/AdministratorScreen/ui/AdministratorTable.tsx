'use client';

import { Loader2, Pencil, ShieldCheck, Trash2, UserCheck, UserX } from 'lucide-react';
import type { UserResponse } from '@/features/user';
import { ADMINISTRATOR_COLUMNS, formatDate, roleLabel } from '../utils';

interface AdministratorTableProps {
  administrators: UserResponse[];
  /** The signed-in user's id, so their own row is marked and left without actions. */
  currentUserId?: string | number | null;
  isLoading?: boolean;
  isError?: boolean;
  isStatusPending?: boolean;
  onEditClick: (admin: UserResponse) => void;
  onToggleStatus: (admin: UserResponse) => void;
  onDeleteClick: (admin: UserResponse) => void;
}

export default function AdministratorTable({
  administrators,
  currentUserId,
  isLoading,
  isError,
  isStatusPending,
  onEditClick,
  onToggleStatus,
  onDeleteClick,
}: AdministratorTableProps) {
  if (isLoading) {
    return (
      <div className="flex items-center justify-center gap-2 p-12 text-[13px] text-[#8A94A6]">
        <Loader2 size={16} className="animate-spin" /> Loading administrators...
      </div>
    );
  }

  if (isError) {
    return (
      <div className="p-12 text-center">
        <p className="text-[14px] font-semibold text-[#C62828]">Could not load administrator records</p>
        <p className="mt-1 text-[12px] text-[#8A94A6]">Check that the API is running, then refresh.</p>
      </div>
    );
  }

  if (administrators.length === 0) {
    return (
      <div className="p-12 text-center">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#F0F4FF]">
          <ShieldCheck size={22} className="text-[#2F5BEA]" />
        </div>
        <p className="mt-3 text-[14px] font-semibold text-[#14213D]">No administrator accounts found</p>
        <p className="mt-1 text-[12px] text-[#8A94A6]">Try a different search.</p>
      </div>
    );
  }

  const isSelf = (admin: UserResponse) => currentUserId != null && String(admin.id) === String(currentUserId);

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left text-[13px] text-[#5B6475]">
        <thead className="border-b border-[#E6E9F0] bg-white text-[10px] font-bold uppercase tracking-wider text-[#8A94A6]">
          <tr>
            {ADMINISTRATOR_COLUMNS.map((column, index) => (
              <th
                key={column}
                className={`py-3 ${index === 0 ? 'px-5' : 'px-3'} ${index === ADMINISTRATOR_COLUMNS.length - 1 ? 'px-5 text-right' : ''}`}
              >
                {column}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-[#F0F2F5]">
          {administrators.map((admin) => (
            <tr key={admin.id} className="transition hover:bg-slate-50/50">
              <td className="px-5 py-3">
                <div className="flex items-center gap-2.5">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#F0F4FF] text-[#2F5BEA]">
                    <ShieldCheck size={14} />
                  </div>
                  <span className="font-semibold text-[#14213D]">{admin.fullName}</span>
                  {isSelf(admin) && (
                    <span className="rounded-full bg-blue-50 px-2 py-0.5 text-[9px] font-bold text-blue-700">You</span>
                  )}
                </div>
              </td>
              <td className="px-3 py-3 font-mono text-[12px] text-[#14213D]">{admin.identifier}</td>
              <td className="px-3 py-3">{admin.email}</td>
              <td className="px-3 py-3 text-[12px]">{roleLabel(admin.role)}</td>
              <td className="px-3 py-3">
                <span
                  className={`inline-flex rounded-full px-2.5 py-1 text-[10px] font-bold ${
                    admin.active ? 'bg-emerald-50 text-emerald-700' : 'bg-slate-100 text-slate-500'
                  }`}
                >
                  {admin.active ? 'Active' : 'Inactive'}
                </span>
              </td>
              <td className="px-3 py-3 text-[12px]">{formatDate(admin.createdAt)}</td>
              <td className="px-5 py-3">
                {isSelf(admin) ? (
                  <div className="text-right text-[11px] text-[#9AA3B2]">Current account</div>
                ) : (
                  <div className="flex items-center justify-end gap-1.5">
                    <button
                      title="Edit administrator"
                      onClick={() => onEditClick(admin)}
                      className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#E6E9F0] text-[#526078] transition hover:border-[#2F5BEA] hover:text-[#2F5BEA]"
                    >
                      <Pencil size={14} />
                    </button>
                    <button
                      title={admin.active ? 'Deactivate administrator' : 'Activate administrator'}
                      disabled={isStatusPending}
                      onClick={() => onToggleStatus(admin)}
                      className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#E6E9F0] text-[#526078] transition hover:border-amber-400 hover:text-amber-600 disabled:opacity-50"
                    >
                      {admin.active ? <UserX size={14} /> : <UserCheck size={14} />}
                    </button>
                    <button
                      title="Delete administrator"
                      onClick={() => onDeleteClick(admin)}
                      className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#F5C6CB] text-[#C62828] transition hover:bg-[#FFEBEE]"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
