'use client';

import { useState } from 'react';
import ResultEntryHeader from './ResultEntryHeader';
import ResultEntryProgress from './ResultEntryProgress';
import ResultEntryGradingScale from './ResultEntryGradingScale';
import ResultEntryStudentList from './ResultEntryStudentList';
import ResultEntryModal from './ResultEntryModal';

export default function ResultEntryScreen() {
  const [selectedStudent, setSelectedStudent] = useState<any>(null);

  return (
    <div className="min-h-full font-sans text-slate-800 pb-10 relative">
      <div className="space-y-4">
        
        <ResultEntryHeader />

        {/* Top Grid */}
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          <ResultEntryProgress />
          <ResultEntryGradingScale />
        </div>

        {/* Main List (Full Width now) */}
        <div className="w-full">
          <ResultEntryStudentList onSelectStudent={setSelectedStudent} />
        </div>
      </div>
      {/* The Modal (Renders only when a student is selected) */}
      {selectedStudent && (
        <ResultEntryModal 
          student={selectedStudent} 
          onClose={() => setSelectedStudent(null)} 
        />
      )}
    </div>
  );
}