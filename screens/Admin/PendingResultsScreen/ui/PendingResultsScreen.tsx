'use client';
import {useRouter,usePathname,useSearchParams} from 'next/navigation';
import PendingResultsHeader from './PendingResultsHeader';
import ResultsTabs from '@/screens/Admin/ResultsScreen/ui/ResultsTabs';
import PendingResultsFilters from './PendingResultsFilters';
import PendingResultsTable from './PendingResultsTable';
import PendingResultsPagination from './PendingResultsPagination';
export default function PendingResultsScreen(){const router=useRouter(),pathname=usePathname(),params=useSearchParams();const update=(key:string,value:string)=>{const next=new URLSearchParams(params.toString());if(value)next.set(key,value);else next.delete(key);next.set('page','1');router.replace(`${pathname}?${next.toString()}`,{scroll:false});};return <div className="min-h-full space-y-4 font-sans text-slate-800"><PendingResultsHeader/><ResultsTabs/><div className="overflow-hidden rounded-xl border border-[#E6E9F0] bg-white shadow-sm"><PendingResultsFilters searchQuery={params.get('q')||''} onSearchChange={v=>update('q',v)} sessionId={Number(params.get('sessionId'))||undefined} onSessionChange={v=>update('sessionId',v)} classId={Number(params.get('classId'))||undefined} onClassChange={v=>update('classId',v)} teacherId={Number(params.get('teacherId'))||undefined} onTeacherChange={v=>update('teacherId',v)}/><PendingResultsTable/><PendingResultsPagination/></div></div>}
