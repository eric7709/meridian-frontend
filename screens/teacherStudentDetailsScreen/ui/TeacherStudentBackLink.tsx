import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function TeacherStudentBackLink() {
  return (
    <div className="mb-2">
      <Link 
        href="/teacher/student" 
        className="inline-flex items-center gap-1.5 text-[12px] font-bold text-[#2F5BEA] hover:underline"
      >
        <ArrowLeft size={14} />
        Back to my students
      </Link>
    </div>
  );
}