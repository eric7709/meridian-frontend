import { Settings, BookOpen, Calculator, Bell } from 'lucide-react';

interface AdminSettingsNavProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

const navItems = [
  { id: 'general', label: 'General Settings', icon: Settings },
  { id: 'academic', label: 'Academic Sessions', icon: BookOpen },
  { id: 'grading', label: 'Grading System', icon: Calculator },
  { id: 'notifications', label: 'Notifications', icon: Bell },
];

export default function AdminSettingsNav({ activeTab, setActiveTab }: AdminSettingsNavProps) {
  return (
    <div className="rounded-xl border border-[#E6E9F0] bg-white p-2 shadow-[0_2px_12px_rgba(20,33,61,0.04)]">
      <nav className="flex flex-col gap-1">
        {navItems.map((item) => {
          const isActive = activeTab === item.id;
          const Icon = item.icon;

          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-[13px] transition-colors ${
                isActive
                  ? 'bg-[#F4F6FB] font-bold text-[#2F5BEA]'
                  : 'font-medium text-[#5B6475] hover:bg-[#F8F9FA] hover:text-[#14213D]'
              }`}
            >
              <Icon size={16} className={isActive ? 'text-[#2F5BEA]' : 'text-[#8A94A6]'} />
              {item.label}
            </button>
          );
        })}
      </nav>
    </div>
  );
}