import { BookOpen } from 'lucide-react';

export default function SubjectsEmpty() {
  return (
    <div className="flex flex-col items-center gap-3 rounded-2xl border border-[#E6E9F0] bg-white px-6 py-16 text-center shadow-[0_1px_2px_rgba(20,33,61,0.05),0_10px_28px_rgba(20,33,61,0.07)]">
      <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#E8EEFF] text-[#2F5BEA]">
        <BookOpen size={24} aria-hidden="true" />
      </div>
      <h2 className="text-lg font-bold">No subjects assigned yet</h2>
      <p className="max-w-sm text-sm text-[#5B6475]">
        Subjects you teach this term will appear here once the school assigns them to you.
      </p>
    </div>
  );
}
