import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import TeacherUploadDetailHeader from './TeacherUploadDetailHeader';
import TeacherUploadDetailSummary from './TeacherUploadDetailSummary';
import TeacherUploadDetailTable from './TeacherUploadDetailTable';

export default function TeacherUploadDetailScreen() {
  return (
    <div className="min-h-full font-sans text-slate-800 pb-10">
      <div className="space-y-4">
        
        {/* Back Link */}
        <div className="mb-2">
          <Link 
            href="/teacher/results" 
            className="inline-flex items-center gap-1.5 text-[12px] font-bold text-[#2F5BEA] hover:underline"
          >
            <ArrowLeft size={14} />
            Back to upload history
          </Link>
        </div>

        {/* Header Section */}
        <TeacherUploadDetailHeader />

        {/* Summary Metadata Card */}
        <TeacherUploadDetailSummary />

        {/* Main Content Card (Read-only Table) */}
        <div className="overflow-hidden rounded-xl border border-[#E6E9F0] bg-white shadow-[0_2px_12px_rgba(20,33,61,0.04)]">
          <TeacherUploadDetailTable />
        </div>

      </div>
    </div>
  );
}