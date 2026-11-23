import { Megaphone } from 'lucide-react';

const announcements = [
  { title: 'Parent-Teacher Conference', date: 'Tomorrow, 9:00 AM', content: 'All parents are invited to discuss student progress. Please inform your guardians.' },
  { title: 'Inter-House Sports', date: 'Friday, 10:00 AM', content: 'The annual sports competition will take place at the main field. Wear your house colors!' },
];

export default function StudentDashboardAnnouncements() {
  return (
    <div className="rounded-xl border border-[#E6E9F0] bg-white p-5 shadow-[0_2px_12px_rgba(20,33,61,0.04)]">
      <div className="mb-4 flex items-center gap-2">
        <Megaphone size={16} className="text-[#2F5BEA]" />
        <h2 className="text-[14px] font-bold text-[#14213D]">School Announcements</h2>
      </div>

      <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
        {announcements.map((ann, i) => (
          <div key={i} className="rounded-lg border border-[#E6E9F0] bg-[#F8F9FA] p-4">
            <div className="flex items-start justify-between gap-2 mb-2">
              <p className="text-[13px] font-bold text-[#14213D]">{ann.title}</p>
              <span className="text-[10px] font-bold text-[#2F5BEA] bg-[#F4F6FB] px-1.5 py-0.5 rounded whitespace-nowrap">{ann.date}</span>
            </div>
            <p className="text-[12px] leading-relaxed text-[#5B6475]">{ann.content}</p>
          </div>
        ))}
      </div>
    </div>
  );
}