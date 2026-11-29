import DashboardHeader from './DashboardHeader';
import DashboardStats from './DashboardStats';
import DashboardPending from './DashboardPending';
import DashboardSchedule from './DashboardSchedule';
import DashboardAnnouncements from './DashboardAnnouncements';

export default function DashboardScreen() {
  return (
    <div className="min-h-full font-sans text-slate-800">
      <div className="space-y-4">
        
        {/* Header Section */}
        <DashboardHeader />

        {/* Top Stats Row */}
        <DashboardStats />

        {/* Middle Grid: Pending & Schedule */}
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
          
          {/* Pending Results takes 2/3 space */}
          <div className="lg:col-span-2">
            <DashboardPending />
          </div>

          {/* Today's Schedule takes 1/3 space */}
          <div className="lg:col-span-1">
            <DashboardSchedule />
          </div>

        </div>

        {/* Bottom Row: Announcements */}
        <DashboardAnnouncements />

      </div>
    </div>
  );
}