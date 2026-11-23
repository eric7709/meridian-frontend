'use client';

interface StudentResultsTabsProps {
  currentTerm: string;
  onTermChange: (val: string) => void;
}

export default function StudentResultsTabs({ currentTerm, onTermChange }: StudentResultsTabsProps) {
  const tabs = ['First Term', 'Second Term', 'Third Term', 'Full year'];

  return (
    <div className="border-b border-[#E6E9F0]">
      <div className="flex items-center gap-6 overflow-x-auto">
        {tabs.map((tab) => {
          const isActive = currentTerm === tab;
          
          return (
            <button
              key={tab}
              onClick={() => onTermChange(tab)}
              className={`relative whitespace-nowrap pb-3 text-[13px] font-semibold transition-colors ${
                isActive
                  ? 'text-[#2F5BEA]'
                  : 'text-[#8A94A6] hover:text-[#14213D]'
              }`}
            >
              {tab}
              
              {isActive && (
                <span className="absolute bottom-0 left-0 h-0.5 w-full rounded-t-md bg-[#2F5BEA]" />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}