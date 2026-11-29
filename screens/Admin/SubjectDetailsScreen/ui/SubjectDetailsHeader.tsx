'use client';

import Link from 'next/link';
import { ChevronLeft, ChevronDown, Download, BookOpen, Layers, Building2 } from 'lucide-react';

interface Option { value: string; label: string; }

interface SubjectDetailsHeaderProps {
  name: string;
  code: string;
  level: string;
  departmentName: string;
  sessions: Option[];
  selectedSessionId: string;
  onSessionChange: (v: string) => void;
  terms: Option[];
  selectedTermId: string;
  onTermChange: (v: string) => void;
  onExport?: () => void;
}

export default function SubjectDetailsHeader({
  name, code, level, departmentName,
  sessions, selectedSessionId, onSessionChange,
  terms, selectedTermId, onTermChange, onExport,
}: SubjectDetailsHeaderProps) {
  return (
    <div className="space-y-4">
      <Link href="/admin/subjects" className="inline-flex items-center gap-1.5 text-[12px] font-bold text-[#2F5BEA] hover:underline">
        <ChevronLeft size={14} />
        Back to subjects
      </Link>

      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div className="flex items-center gap-3.5">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-linear-to-br from-[#2F5BEA] to-[#1E3FA8] shadow-sm">
            <BookOpen size={22} className="text-white" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-[26px] font-bold tracking-tight text-[#14213D]">{name}</h1>
              <span className="rounded-md bg-[#F0F4FF] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#2F5BEA]">{code}</span>
            </div>
            <p className="mt-1 flex flex-wrap items-center gap-3 text-[13px] text-[#5B6475]">
              <span className="inline-flex items-center gap-1.5"><Layers size={12} className="text-[#2F5BEA]" />{level}</span>
              <span className="inline-flex items-center gap-1.5"><Building2 size={12} className="text-[#2F5BEA]" />{departmentName}</span>
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="relative">
            <select value={selectedSessionId} onChange={(e) => onSessionChange(e.target.value)} className="h-8 appearance-none rounded-lg border border-[#E6E9F0] bg-white pl-3 pr-8 text-[12px] font-semibold text-[#14213D] shadow-sm outline-none cursor-pointer hover:bg-slate-50">
              {sessions.map((s) => <option key={s.value} value={s.value}>{s.label}</option>)}
            </select>
            <ChevronDown size={14} className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-[#8A94A6]" />
          </div>

          <div className="relative">
            <select value={selectedTermId} onChange={(e) => onTermChange(e.target.value)} className="h-8 appearance-none rounded-lg border border-[#E6E9F0] bg-white pl-3 pr-8 text-[12px] font-semibold text-[#14213D] shadow-sm outline-none cursor-pointer hover:bg-slate-50">
              {terms.map((t) => <option key={t.value} value={t.value}>{t.label}</option>)}
            </select>
            <ChevronDown size={14} className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-[#8A94A6]" />
          </div>

          <button onClick={onExport} className="flex items-center gap-1.5 rounded-lg bg-[#2F5BEA] px-3.5 py-1.5 text-[13px] font-semibold text-white shadow-sm transition hover:bg-[#2348c5]">
            <Download size={14} />
            Export
          </button>
        </div>
      </div>
    </div>
  );
}
