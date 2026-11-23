import { Megaphone } from 'lucide-react';

const announcements = [
  { title: 'First Term Results Deadline', date: 'Today, 2:00 PM', content: 'All teachers must submit their scores by Friday. Late submissions will not be accepted.' },
  { title: 'Staff Meeting', date: 'Friday, 3:00 PM', content: 'There will be a brief staff meeting in the main hall to discuss the upcoming parent-teacher conference.' },
];

export default function TeacherDashboardAnnouncements() {
  return (
    <div className="rounded-xl border border-[#E6E9F0] bg-white p-5 shadow-[0_2px_12px_rgba(20,33,61,0.04)]">
      <div className="mb-4 flex items-center gap-2">
        <Megaphone size={16} className="text-[#2F5BEA]" />
        <h2 className="text-[14px] font-bold text-[#14213D]">Announcements</h2>
      </div>

      <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
        {announcements.map((ann, i) => (
          <div key={i} className="rounded-lg border border-[#E6E9F0] bg-[#F8F9FA] p-4">
            <div className="flex items-start justify-between gap-2 mb-2">
              <p className="text-[13px] font-bold text-[#14213D]">{ann.title}</p>
              <span className="text-[10px] font-bold text-[#F57F17] bg-[#FFF8E1] px-1.5 py-0.5 rounded">{ann.date}</span>
            </div>
            <p className="text-[12px] leading-relaxed text-[#5B6475]">{ann.content}</p>
          </div>
        ))}
      </div>
    </div>
  );
}