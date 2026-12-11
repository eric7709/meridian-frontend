'use client';
import {useQueryClient} from '@tanstack/react-query';
import {RefreshCw} from 'lucide-react';
export default function DashboardHeader(){const client=useQueryClient();return <div className="rounded-xl border border-[#E6E9F0] bg-white p-5 shadow-sm"><div className="flex flex-wrap items-center justify-between gap-3"><div><h1 className="text-2xl font-extrabold tracking-tight text-[#14213D]">Admin Overview</h1><p className="mt-1 text-xs text-[#5B6475]">System-wide statistics from the current school records.</p></div><button onClick={()=>void client.invalidateQueries()} className="inline-flex items-center gap-2 rounded-lg border border-[#E6E9F0] bg-white px-3 py-2 text-xs font-semibold text-[#14213D] hover:bg-slate-50"><RefreshCw size={14}/>Refresh data</button></div></div>}
