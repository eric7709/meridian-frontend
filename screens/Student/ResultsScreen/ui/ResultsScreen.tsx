'use client';
import Link from 'next/link';
import { useMemo } from 'react';
import { useRouter,usePathname,useSearchParams } from 'next/navigation';
import { usePortalResults } from '@/features/portal/hooks/usePortalResults';
import { useSearchAcademicSessions } from '@/features/academicSession/hooks';
import { BookOpen, Award, TrendingUp } from 'lucide-react';

export default function ResultsScreen() {
 const router=useRouter(); const pathname=usePathname(); const params=useSearchParams();
 const sessionsQuery=useSearchAcademicSessions({page:1,limit:100});
 const sessions=sessionsQuery.data?.data??[];
 const selectedSessionId=Number(params.get('sessionId'))||sessions.find(s=>s.isCurrent)?.id||sessions[0]?.id;
 const selectedTerm=params.get('term')||'FIRST';
 const resultQuery=usePortalResults({sessionId:selectedSessionId,term:selectedTerm});
 const result=resultQuery.data;
 const termRows=result?.terms??[];
 const selectedTermResult=termRows.find(t=>t.term===selectedTerm)||termRows[0];
 const subjects=selectedTermResult?.subjects??[];
 const average=selectedTermResult?.average??result?.average;
 const update=(key:string,value:string)=>{const next=new URLSearchParams(params.toString());if(value)next.set(key,value);else next.delete(key);router.replace(`${pathname}?${next.toString()}`,{scroll:false});};
 const termOptions=useMemo(()=>termRows.map(t=>t.term).filter((v):v is string=>Boolean(v)),[termRows]);
 return <div className="space-y-4 font-sans text-slate-800">
  <section className="rounded-xl border border-[#E6E9F0] bg-white p-5 shadow-[0_2px_12px_rgba(20,33,61,0.04)]">
   <div className="flex flex-wrap items-start justify-between gap-3"><div><h1 className="text-[24px] font-extrabold tracking-tight text-[#14213D]">My Results</h1><p className="mt-1 text-[13px] text-[#5B6475]">Your published academic performance.</p></div><div className="flex flex-wrap gap-2"><select aria-label="Academic session" value={selectedSessionId??''} onChange={e=>update('sessionId',e.target.value)} className="h-9 rounded-lg border border-[#E6E9F0] bg-white px-3 text-xs font-semibold" disabled={sessionsQuery.isLoading}><option value="">Select session</option>{sessions.map(s=><option key={s.id} value={s.id}>{s.label}</option>)}</select><select aria-label="Term" value={selectedTerm} onChange={e=>update('term',e.target.value)} className="h-9 rounded-lg border border-[#E6E9F0] bg-white px-3 text-xs font-semibold">{(termOptions.length?termOptions:['FIRST','SECOND','THIRD']).map(t=><option key={t} value={t}>{t==='FIRST'?'First Term':t==='SECOND'?'Second Term':'Third Term'}</option>)}</select></div></div>
   {resultQuery.isLoading&&<p className="mt-6 text-sm text-slate-500">Loading your results…</p>}
   {resultQuery.error&&<p role="alert" className="mt-4 rounded-lg bg-red-50 p-3 text-sm text-red-700">{(resultQuery.error as Error).message||'Unable to load results.'}</p>}
   {!resultQuery.isLoading&&!resultQuery.error&&result&&<div className="mt-5 grid gap-3 sm:grid-cols-3"><div className="rounded-xl bg-[#F5F7FC] p-4"><div className="flex items-center gap-2 text-xs text-[#68758B]"><Award size={15}/> Average</div><p className="mt-2 text-2xl font-extrabold text-[#14213D]">{average==null?'—':`${Number(average).toFixed(2)}%`}</p></div><div className="rounded-xl bg-[#F5F7FC] p-4"><div className="flex items-center gap-2 text-xs text-[#68758B]"><BookOpen size={15}/> Subjects</div><p className="mt-2 text-2xl font-extrabold text-[#14213D]">{subjects.length}</p></div><div className="rounded-xl bg-[#F5F7FC] p-4"><div className="flex items-center gap-2 text-xs text-[#68758B]"><TrendingUp size={15}/> Class position</div><p className="mt-2 text-2xl font-extrabold text-[#14213D]">{selectedTermResult?.classPosition??'—'}{selectedTermResult?.classSize?` / ${selectedTermResult.classSize}`:''}</p></div></div>}
  </section>
  <section className="overflow-hidden rounded-xl border border-[#E6E9F0] bg-white"><div className="border-b border-[#E6E9F0] p-4"><h2 className="text-sm font-bold text-[#14213D]">{selectedTerm==='FIRST'?'First Term':selectedTerm==='SECOND'?'Second Term':selectedTerm==='THIRD'?'Third Term':selectedTerm} subject results</h2><p className="mt-1 text-xs text-[#8A94A6]">{result?.sessionLabel||sessions.find(s=>s.id===selectedSessionId)?.label||'Academic session'}</p></div>
   {resultQuery.isLoading?<div className="p-8 text-center text-sm text-slate-500">Loading subject scores…</div>:subjects.length===0?<div className="p-8 text-center text-sm text-slate-500">No published subject results are available for this term.</div>:<div className="overflow-x-auto"><table className="w-full text-left text-xs"><thead className="bg-[#F8F9FA] text-[10px] uppercase text-[#8A94A6]"><tr><th className="px-4 py-3">Subject</th><th className="px-4 py-3">CA</th><th className="px-4 py-3">Exam</th><th className="px-4 py-3">Total</th><th className="px-4 py-3">Grade</th><th className="px-4 py-3">Position</th><th className="px-4 py-3">Remark</th></tr></thead><tbody className="divide-y divide-[#F0F2F5]">{subjects.map((s,i)=><tr key={`${s.subjectCode||s.subjectName}-${i}`}><td className="px-4 py-3 font-semibold text-[#14213D]">{s.subjectId?<Link className="hover:text-[#2F5BEA] hover:underline" href={`/student/results/subject?subjectId=${s.subjectId}&subjectName=${encodeURIComponent(s.subjectName||'Subject')}`}>{s.subjectName||'—'}</Link>:(s.subjectName||'—')}</td><td className="px-4 py-3">{s.ca??'—'}</td><td className="px-4 py-3">{s.exam??'—'}</td><td className="px-4 py-3 font-bold">{s.total??'—'}</td><td className="px-4 py-3">{s.grade??'—'}</td><td className="px-4 py-3">{s.position??'—'}</td><td className="px-4 py-3">{s.remark??'—'}</td></tr>)}</tbody></table></div>}
  </section>
  {result?.terms?.length? <section className="rounded-xl border border-[#E6E9F0] bg-white p-4"><h2 className="text-sm font-bold text-[#14213D]">Term performance</h2><div className="mt-3 grid gap-2 sm:grid-cols-3">{result.terms.map(t=><button key={t.term} onClick={()=>update('term',t.term||'')} className={`rounded-lg border p-3 text-left ${t.term===selectedTerm?'border-[#2F5BEA] bg-[#F4F7FF]':'border-[#E6E9F0]'}`}><p className="text-xs font-semibold text-[#14213D]">{t.term==='FIRST'?'First Term':t.term==='SECOND'?'Second Term':t.term==='THIRD'?'Third Term':t.term}</p><p className="mt-1 text-lg font-extrabold text-[#14213D]">{t.average==null?'—':`${Number(t.average).toFixed(2)}%`}</p></button>)}</div></section>:null}
  {selectedTermResult?.formTeacherRemark&&<section className="rounded-xl border border-[#E6E9F0] bg-white p-4"><h2 className="text-sm font-bold text-[#14213D]">Form teacher's remark</h2><p className="mt-2 text-sm text-[#5B6475]">{selectedTermResult.formTeacherRemark}</p></section>}
 </div>;
}
