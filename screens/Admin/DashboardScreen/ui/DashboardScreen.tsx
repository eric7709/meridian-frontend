import DashboardHeader from './DashboardHeader';
import DashboardStats from './DashboardStats';
import EnrollmentChart from './EnrollmentChart';
import RecentActivity from './RecentActivity';
import PendingTasks from './PendingTasks';

export default function DashboardScreen() {
  return (
    <div className="min-h-full font-sans text-slate-800">
      <div className="space-y-4">
        
        {/* Header Section */}
        <DashboardHeader />

        {/* Top Stats Row */}
        <DashboardStats />

        {/* Middle Grid: Chart & Activity */}
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
          
          {/* Chart takes 2/3 space */}
          <div className="lg:col-span-2">
            <EnrollmentChart />
          </div>
          {/* Activity Feed takes 1/3 space */}
          <div className="lg:col-span-1">
            <RecentActivity />
          </div>

        </div>

        {/* Bottom Row: Pending Tasks */}
        <PendingTasks />

      </div>
    </div>
  );
} 