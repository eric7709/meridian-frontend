'use client';

import { Building2, Eye, Loader2, Mail, MapPin, Pencil, Phone, Trash2 } from 'lucide-react';
import type { BranchRecord } from '@/features/branch';

/** City and state only; the street address lives in the details view. */
const cityAndState = (branch: BranchRecord) => [branch.city, branch.state].filter(Boolean).join(', ') || '—';

interface BranchTableProps {
  branches: BranchRecord[];
  isLoading?: boolean;
  isError?: boolean;
  onViewClick: (branch: BranchRecord) => void;
  onEditClick: (branch: BranchRecord) => void;
  onDeleteClick: (branch: BranchRecord) => void;
  onOpenClick: (branch: BranchRecord) => void;
}

export default function BranchTable({
  branches,
  isLoading,
  isError,
  onViewClick,
  onEditClick,
  onDeleteClick,
  onOpenClick,
}: BranchTableProps) {
  if (isLoading) {
    return (
      <div className="flex items-center justify-center gap-2 p-12 text-[13px] text-[#8A94A6]">
        <Loader2 size={16} className="animate-spin" /> Loading branches...
      </div>
    );
  }

  if (isError) {
    return (
      <div className="p-12 text-center">
        <p className="text-[14px] font-semibold text-[#C62828]">Could not load branches</p>
        <p className="mt-1 text-[12px] text-[#8A94A6]">Check that the API is running, then refresh.</p>
      </div>
    );
  }

  if (branches.length === 0) {
    return (
      <div className="p-12 text-center">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#F0F4FF]">
          <Building2 size={22} className="text-[#2F5BEA]" />
        </div>
        <p className="mt-3 text-[14px] font-semibold text-[#14213D]">No branches found</p>
        <p className="mt-1 text-[12px] text-[#8A94A6]">Try a different search, or add a new branch.</p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left text-[13px] text-[#5B6475]">
        <thead className="border-b border-[#E6E9F0] bg-white text-[10px] font-bold uppercase tracking-wider text-[#8A94A6]">
          <tr>
            <th className="px-5 py-3">Branch</th>
            <th className="px-3 py-3">Phone</th>
            <th className="px-3 py-3">Email</th>
            <th className="px-3 py-3">City / State</th>
            <th className="px-3 py-3">Principal</th>
            <th className="px-3 py-3">Status</th>
            <th className="px-5 py-3 text-right">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-[#F0F2F5]">
          {branches.map((branch) => (
            <tr key={branch.id} className="group transition hover:bg-slate-50/50">
              <td className="px-5 py-3">
                <div className="flex items-center gap-2.5">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#F0F4FF] text-[#2F5BEA]">
                    <Building2 size={14} />
                  </div>
                  <div>
                    <p className="font-semibold text-[#14213D]">{branch.name}</p>
                    {branch.code && <p className="font-mono text-[11px] text-[#8A94A6]">{branch.code}</p>}
                  </div>
                </div>
              </td>
              <td className="px-3 py-3">
                <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
                  <Phone size={12} />
                  {branch.phone || '—'}
                </span>
              </td>
              <td className="px-3 py-3">
                <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
                  <Mail size={12} />
                  {branch.email || '—'}
                </span>
              </td>
              <td className="px-3 py-3">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin size={12} className="shrink-0" />
                  {cityAndState(branch)}
                </span>
              </td>
              <td className="px-3 py-3 text-[12px]">
                {branch.principalName || <span className="text-[#8A94A6]">Not assigned</span>}
              </td>
              <td className="px-3 py-3">
                <span
                  className={`inline-flex rounded-full px-2.5 py-1 text-[10px] font-bold ${
                    branch.active ? 'bg-emerald-50 text-emerald-700' : 'bg-slate-100 text-slate-500'
                  }`}
                >
                  {branch.active ? 'Active' : 'Inactive'}
                </span>
              </td>
              <td className="px-5 py-3">
                <div className="flex items-center justify-end gap-2">
                  <button
                    onClick={() => onViewClick(branch)}
                    className="rounded-lg border border-[#E6E9F0] p-2 text-[#5B6475] transition hover:bg-slate-50"
                    aria-label={`View details of ${branch.name}`}
                    title="View details"
                  >
                    <Eye size={14} />
                  </button>
                  <button
                    onClick={() => onEditClick(branch)}
                    className="rounded-lg border border-[#E6E9F0] p-2 text-[#2F5BEA] transition hover:bg-[#F0F4FF]"
                    aria-label={`Edit ${branch.name}`}
                    title="Edit branch"
                  >
                    <Pencil size={14} />
                  </button>
                  <button
                    onClick={() => onDeleteClick(branch)}
                    className="rounded-lg border border-[#F5C6CB] p-2 text-[#C62828] transition hover:bg-[#FFEBEE]"
                    aria-label={`Delete ${branch.name}`}
                    title="Delete branch"
                  >
                    <Trash2 size={14} />
                  </button>
                  <button
                    onClick={() => onOpenClick(branch)}
                    className="rounded-lg bg-[#EEF2FF] px-3 py-2 text-[11px] font-bold text-[#2F5BEA] transition hover:bg-[#E0E7FF]"
                  >
                    Open
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
