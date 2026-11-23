import AdminDashboardHeader from './AdminDashboardHeader';
import AdminDashboardStats from './AdminDashboardStats';
import AdminEnrollmentChart from './AdminEnrollmentChart';
import AdminRecentActivity from './AdminRecentActivity';
import AdminPendingTasks from './AdminPendingTasks';

export default function AdminDashboardScreen() {
  return (
    <div className="min-h-full font-sans text-slate-800">
      <div className="space-y-4">
        
        {/* Header Section */}
        <AdminDashboardHeader />

        {/* Top Stats Row */}
        <AdminDashboardStats />

        {/* Middle Grid: Chart & Activity */}
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
          
          {/* Chart takes 2/3 space */}
          <div className="lg:col-span-2">
            <AdminEnrollmentChart />
          </div>

          {/* Activity Feed takes 1/3 space */}
          <div className="lg:col-span-1">
            <AdminRecentActivity />
          </div>

        </div>

        {/* Bottom Row: Pending Tasks */}
        <AdminPendingTasks />

      </div>
    </div>
  );
} 