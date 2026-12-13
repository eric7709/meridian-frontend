'use client';

import { useState } from 'react';
import { Search } from 'lucide-react';
import Link from 'next/link';
import { STUDENTS } from '../utils/constants';

export default function ClassroomDetailsStudents() {
  const [query, setQuery] = useState('');

  const filtered = STUDENTS.filter(
    (s) =>
      s.name.toLowerCase().includes(query.toLowerCase()) ||
      s.admissionNo.toLowerCase().includes(query.toLowerCase()),
  );

  return (
    <div className="overflow-hidden rounded-xl border border-[#E6E9F0] bg-white shadow-sm">
      <div className="flex flex-col gap-3 border-b border-[#E6E9F0] p-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-[14px] font-bold text-[#14213D]">Students</h2>
          <p className="mt-0.5 text-[11px] text-[#8A94A6]">
            {STUDENTS.length} enrolled in this class
          </p>
        </div>

        <div className="relative w-full max-w-xs">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#8A94A6]" />
          <input
            type="text"
            placeholder="Search by name or admission no..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="h-9 w-full rounded-lg border border-[#E6E9F0] bg-white pl-9 pr-3 text-[12px] text-[#14213D] outline-none transition-all placeholder:text-[#8A94A6] focus:border-[#2F5BEA] focus:ring-2 focus:ring-[#2F5BEA]/20"
          />
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-[13px] text-[#5B6475]">
          <thead className="bg-[#F8F9FA] text-[10px] font-bold uppercase tracking-wider text-[#8A94A6]">
            <tr>
              <th className="px-5 py-3">Student</th>
              <th className="px-3 py-3">Admission No.</th>
              <th className="px-3 py-3 text-center">Gender</th>
              <th className="px-3 py-3 text-center">Avg</th>
              <th className="px-3 py-3 text-center">Grade</th>
              <th className="px-5 py-3 text-right">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#F0F2F5]">
            {filtered.length === 0 ? (
              <tr>
                <td colSpan={6} className="px-5 py-8 text-center text-[12px] text-[#8A94A6]">
                  No students match your search.
                </td>
              </tr>
            ) : (
              filtered.map((s) => (
                <tr key={s.id} className="transition hover:bg-slate-50/50">
                  <td className="px-5 py-3">
                    <div className="flex items-center gap-2.5">
                      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#F0F4FF] text-[11px] font-bold text-[#2F5BEA]">
                        {s.name.split(' ').map((n) => n[0]).slice(0, 2).join('')}
                      </div>
                      <Link href={`/admin/students/${s.id}`} className="cursor-pointer font-semibold text-[#14213D] hover:text-[#2F5BEA] hover:underline">{s.name}</Link>
                    </div>
                  </td>
                  <td className="px-3 py-3 text-[12px] font-mono">{s.admissionNo}</td>
                  <td className="px-3 py-3 text-center text-[12px]">{s.gender}</td>
                  <td className="px-3 py-3 text-center font-bold text-[#14213D]">{s.avgScore}</td>
                  <td className="px-3 py-3 text-center">
                    <span
                      className={`inline-flex items-center justify-center rounded px-2 py-0.5 text-[11px] font-bold ${
                        s.grade === 'A1'
                          ? 'bg-[#E8F5E9] text-[#2E7D32]'
                          : s.grade === 'B2'
                          ? 'bg-[#E3F2FD] text-[#1565C0]'
                          : 'bg-[#FFF8E1] text-[#F57F17]'
                      }`}
                    >
                      {s.grade}
                    </span>
                  </td>
                  <td className="px-5 py-3 text-right">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                        s.status === 'active'
                          ? 'bg-[#E8F5E9] text-[#2E7D32]'
                          : 'bg-[#FFF8E1] text-[#F57F17]'
                      }`}
                    >
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${
                          s.status === 'active' ? 'bg-[#2E7D32]' : 'bg-[#F57F17]'
                        }`}
                      />
                      {s.status === 'active' ? 'Active' : 'On Leave'}
                    </span>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
