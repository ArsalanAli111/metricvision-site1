import { Header } from '@/components/layout/header';
import { ActivityChart } from '@/components/dashboard/activity-chart';
import { PlatformStats } from '@/components/dashboard/platform-stats';
import { RecentCourses } from '@/components/dashboard/recent-courses';
import { UpcomingSchedule } from '@/components/dashboard/upcoming-schedule';
import { Leaderboard } from '@/components/dashboard/leaderboard';

export default function DashboardPage() {
  return (
    <div className="flex min-h-screen w-full flex-col bg-muted/40">
      <Header />
      <main className="flex-1 p-4 sm:px-6 md:p-8">
        <div className="mx-auto w-full max-w-screen-xl">
          <div className="mb-8">
            <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
            <p className="text-lg text-muted-foreground">Welcome back! Here's a summary of your activity.</p>
          </div>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-8 lg:grid-cols-4">
            {/* Column 1 */}
            <div className="grid auto-rows-max items-start gap-6 md:gap-8 lg:col-span-1">
              <ActivityChart />
              <PlatformStats />
            </div>
            {/* Column 2 */}
            <div className="grid auto-rows-max items-start gap-6 md:gap-8 lg:col-span-1">
              <RecentCourses />
            </div>
            {/* Column 3 */}
            <div className="grid auto-rows-max items-start gap-6 md:gap-8 lg:col-span-1">
              <UpcomingSchedule />
              <Leaderboard />
            </div>
            {/* Column 4 */}
            <div className="grid auto-rows-max items-start gap-6 md:gap-8 lg:col-span-1">
              <RecentCourses />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
