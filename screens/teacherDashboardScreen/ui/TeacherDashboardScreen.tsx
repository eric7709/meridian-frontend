import TeacherDashboardHeader from './TeacherDashboardHeader';
import TeacherDashboardStats from './TeacherDashboardStats';
import TeacherDashboardPending from './TeacherDashboardPending';
import TeacherDashboardSchedule from './TeacherDashboardSchedule';
import TeacherDashboardAnnouncements from './TeacherDashboardAnnouncements';

export default function TeacherDashboardScreen() {
  return (
    <div className="min-h-full font-sans text-slate-800">
      <div className="space-y-4">
        
        {/* Header Section */}
        <TeacherDashboardHeader />

        {/* Top Stats Row */}
        <TeacherDashboardStats />

        {/* Middle Grid: Pending & Schedule */}
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
          
          {/* Pending Results takes 2/3 space */}
          <div className="lg:col-span-2">
            <TeacherDashboardPending />
          </div>

          {/* Today's Schedule takes 1/3 space */}
          <div className="lg:col-span-1">
            <TeacherDashboardSchedule />
          </div>

        </div>

        {/* Bottom Row: Announcements */}
        <TeacherDashboardAnnouncements />

      </div>
    </div>
  );
}