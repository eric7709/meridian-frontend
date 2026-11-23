import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import AdminResultReviewHeader from './AdminResultReviewHeader';
import AdminResultReviewSummary from './AdminResultReviewSummary';
import AdminResultReviewTable from './AdminResultReviewTable';

export default function AdminResultReviewScreen() {
  return (
    <div className="min-h-full font-sans text-slate-800">
      <div className="space-y-4">
        
        {/* Back Link */}
        <div className="mb-2">
          <Link 
            href="/admin/results/pending" 
            className="inline-flex items-center gap-1.5 text-[12px] font-bold text-[#2F5BEA] hover:underline"
          >
            <ArrowLeft size={14} />
            Back to pending results
          </Link>
        </div>

        {/* Header Section (With Approve/Reject Actions) */}
        <AdminResultReviewHeader />

        {/* Summary Stats (To help Admin verify quickly) */}
        <AdminResultReviewSummary />

        {/* Main Content Card (Read-only Table of Scores) */}
        <div className="overflow-hidden rounded-xl border border-[#E6E9F0] bg-white shadow-[0_2px_12px_rgba(20,33,61,0.04)]">
          <AdminResultReviewTable />
        </div>

      </div>
    </div>
  );
}