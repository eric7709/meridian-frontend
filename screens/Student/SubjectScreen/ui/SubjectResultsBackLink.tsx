import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function SubjectResultsBackLink() {
  return (
    <div className="mb-2">
      <Link 
        href="/student/results" 
        className="inline-flex items-center gap-1.5 text-[12px] font-bold text-[#2F5BEA] hover:underline"
      >
        <ArrowLeft size={14} />
        Back to results
      </Link>
    </div>
  );
}