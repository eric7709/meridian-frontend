import DashboardHeader from './DashboardHeader';
import CaptainBadge from './CaptainBadge';
import HeadPrefectCard from './HeadPrefectCard';
import DashboardStats from './DashboardStats';
import DashboardSchedule from './DashboardSchedule';
import DashboardRecentResults from './DashboardRecentResults';
import DashboardAnnouncements from './DashboardAnnouncements';
import DashboardFees from './DashboardFees';

export default function DashboardScreen() {
  return (
    <div className="min-h-full font-sans text-slate-800">
      <div className="space-y-5">
        <DashboardHeader />
        <HeadPrefectCard />
        <div className="flex flex-wrap items-center gap-3 empty:hidden">
          <CaptainBadge />
        </div>
        <DashboardStats />

        {/* Both columns stretch to the same height; the last card in each fills what is left. */}
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
          <div className="flex min-w-0 flex-col gap-4 lg:col-span-2 [&>*:last-child]:flex-1">
            <DashboardRecentResults />
            <DashboardAnnouncements />
          </div>
          <div className="flex min-w-0 flex-col gap-4 [&>*:last-child]:flex-1">
            <DashboardFees />
            <DashboardSchedule />
          </div>
        </div>
      </div>
    </div>
  );
}
