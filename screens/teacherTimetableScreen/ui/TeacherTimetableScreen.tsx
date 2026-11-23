import TeacherTimetableHeader from './TeacherTimetableHeader';
import TeacherTimetableGrid from './TeacherTimetableGrid';

export default function TeacherTimetableScreen() {
  return (
    <div className="min-h-full font-sans text-slate-800">
      <div className="space-y-4">
        
        <TeacherTimetableHeader />
        
        <TeacherTimetableGrid />

      </div>
    </div>
  );
}