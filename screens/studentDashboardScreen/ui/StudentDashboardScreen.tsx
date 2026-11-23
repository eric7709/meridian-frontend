import StudentDashboardHeader from './StudentDashboardHeader';
import StudentDashboardStats from './StudentDashboardStats';
import StudentDashboardSchedule from './StudentDashboardSchedule';
import StudentDashboardRecentResults from './StudentDashboardRecentResults';
import StudentDashboardAnnouncements from './StudentDashboardAnnouncements';

export default function StudentDashboardScreen() {
  return (
    <div className="min-h-full font-sans text-slate-800">
      <div className="space-y-4">
        
        {/* Header Section */}
        <StudentDashboardHeader />

        {/* Top Stats Row */}
        <StudentDashboardStats />

        {/* Middle Grid: Recent Results & Schedule */}
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
          
          {/* Recent Results takes 2/3 space */}
          <div className="lg:col-span-2">
            <StudentDashboardRecentResults />
          </div>

          {/* Today's Schedule takes 1/3 space */}
          <div className="lg:col-span-1">
            <StudentDashboardSchedule />
          </div>

        </div>

        {/* Bottom Row: Announcements */}
        <StudentDashboardAnnouncements />

      </div>
    </div>
  );
}