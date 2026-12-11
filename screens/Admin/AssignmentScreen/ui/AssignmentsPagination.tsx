'use client';
import { ChevronLeft, ChevronRight } from 'lucide-react';
export default function AssignmentsPagination({page,totalPages,total,limit,onPageChange}:{page:number;totalPages:number;total:number;limit:number;onPageChange:(page:number)=>void}) {
 const start=total===0?0:(page-1)*limit+1; const end=Math.min(page*limit,total);
 return <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#E6E9F0] bg-white p-4"><span className="text-xs font-medium text-[#8A94A6]">Showing {start}–{end} of {total} assignments</span><div className="flex items-center gap-1"><button aria-label="Previous page" onClick={()=>onPageChange(page-1)} disabled={page<=1} className="flex h-8 w-8 items-center justify-center rounded-md border disabled:opacity-40"><ChevronLeft size={14}/></button><span className="px-2 text-xs font-semibold text-[#14213D]">Page {page} of {totalPages}</span><button aria-label="Next page" onClick={()=>onPageChange(page+1)} disabled={page>=totalPages} className="flex h-8 w-8 items-center justify-center rounded-md border disabled:opacity-40"><ChevronRight size={14}/></button></div></div>;
}
