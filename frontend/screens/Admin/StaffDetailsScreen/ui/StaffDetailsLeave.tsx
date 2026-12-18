'use client';

import type { LeaveRequestResponse } from '@/features/leaveRequest/types';
import { LEAVE_STATUS_STYLES, formatDate, label } from '../utils';

export default function StaffDetailsLeave({
  requests,
  isLoading,
}: {
  requests: LeaveRequestResponse[];
  isLoading?: boolean;
}) {
  return (
    <div className="overflow-hidden rounded-xl border border-[#E6E9F0] bg-white shadow-sm">
      <div className="flex items-center justify-between border-b border-[#E6E9F0] p-5">
        <h2 className="text-[14px] font-bold text-[#14213D]">Leave history</h2>
        <span className="rounded-full bg-[#F4F6FB] px-2.5 py-1 text-[11px] font-bold text-[#5B6475]">
          {requests.length}
        </span>
      </div>

      {isLoading ? (
        <p className="p-8 text-center text-[12px] text-[#8A94A6]">Loading leave requests...</p>
      ) : requests.length === 0 ? (
        <p className="p-8 text-center text-[12px] text-[#8A94A6]">No leave requests on record.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left text-[13px] text-[#5B6475]">
            <thead className="bg-[#F8F9FA] text-[10px] font-bold uppercase tracking-wider text-[#8A94A6]">
              <tr>
                <th className="px-5 py-3">From</th>
                <th className="px-3 py-3">To</th>
                <th className="px-3 py-3">Reason</th>
                <th className="px-5 py-3 text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F0F2F5]">
              {requests.map((r) => (
                <tr key={r.id} className="transition hover:bg-slate-50/50">
                  <td className="px-5 py-3 text-[12px] font-medium text-[#14213D]">{formatDate(r.fromDate)}</td>
                  <td className="px-3 py-3 text-[12px] font-medium text-[#14213D]">{formatDate(r.toDate)}</td>
                  <td className="max-w-[220px] truncate px-3 py-3 text-[12px]">{r.reason || '—'}</td>
                  <td className="px-5 py-3 text-right">
                    <span className={`inline-flex rounded-full px-2.5 py-1 text-[10px] font-bold uppercase ${LEAVE_STATUS_STYLES[r.status ?? ''] ?? 'bg-slate-100 text-slate-600'}`}>
                      {label(r.status)}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
