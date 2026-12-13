'use client';

import { useDashboardFilters } from '../utils/useDashboardFilters';
import DashboardHeader from './DashboardHeader';
import DashboardStats from './DashboardStats';
import EnrollmentChart from './EnrollmentChart';
import RecentActivity from './RecentActivity';
import PendingTasks from './PendingTasks';

export default function DashboardScreen() {
  const controls = useDashboardFilters();
  const { filters } = controls;

  return (
    <div className="min-h-full font-sans text-slate-800">
      <div className="space-y-4">
        {/* Title + Session / Term / date-range filters */}
        <DashboardHeader controls={controls} />

        {/* Headline numbers for the chosen period */}
        <DashboardStats filters={filters} sessionText={controls.sessionText} />

        {/* Chart (2/3) beside the activity feed (1/3) */}
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <EnrollmentChart highlightYear={controls.highlightYear} sessionText={controls.sessionText} />
          </div>
          <div className="lg:col-span-1">
            <RecentActivity from={filters?.from} to={filters?.to} />
          </div>
        </div>

        <PendingTasks filters={filters} />
      </div>
    </div>
  );
}
