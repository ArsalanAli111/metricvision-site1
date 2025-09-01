import { Header } from '@/components/layout/header';
import { ActivityChart } from '@/components/dashboard/activity-chart';
import { PlatformStats } from '@/components/dashboard/platform-stats';
import { ProgressStats } from '@/components/dashboard/progress-stats';
import { Schedule } from '@/components/dashboard/schedule';
import { GroupCourse } from '@/components/dashboard/group-course';

export default function DashboardPage() {
  return (
    <div className="flex min-h-screen w-full flex-col bg-muted/40">
      <Header />
      <main className="flex-1 p-4 sm:px-6 md:p-8">
        <div className="mx-auto w-full max-w-screen-xl">
          <div className="grid grid-cols-1 gap-4 md:gap-8 lg:grid-cols-3">
            {/* Column 1 */}
            <div className="grid auto-rows-max items-start gap-4 md:gap-8">
              <ActivityChart />
              <PlatformStats />
            </div>
            {/* Column 2 */}
            <div className="grid auto-rows-max items-start gap-4 md:gap-8">
              <ProgressStats />
              <GroupCourse />
            </div>
            {/* Column 3 */}
            <div className="grid auto-rows-max items-start gap-4 md:gap-8">
              <Schedule />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
