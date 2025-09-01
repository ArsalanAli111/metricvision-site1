import { Header } from '@/components/layout/header';
import { ActivityChart } from '@/components/dashboard/activity-chart';
import { PlatformStats } from '@/components/dashboard/platform-stats';
import { ProgressStats } from '@/components/dashboard/progress-stats';
import { Schedule } from '@/components/dashboard/schedule';
import { GroupCourse } from '@/components/dashboard/group-course';

export default function DashboardPage() {
  return (
    <div className="flex min-h-screen w-full flex-col">
      <Header />
      <main className="flex-1 p-4 sm:px-6 md:gap-8 md:p-8">
        <div className="mx-auto grid w-full max-w-screen-xl items-start gap-4 md:gap-8 lg:grid-cols-3">
          {/* Left Column */}
          <div className="grid auto-rows-max items-start gap-4 lg:gap-8">
            <ActivityChart />
            <PlatformStats />
          </div>

          {/* Center Column */}
          <div className="grid auto-rows-max items-start gap-4 lg:gap-8">
            <ProgressStats />
            <Schedule />
          </div>

          {/* Right Column */}
          <div className="grid auto-rows-max items-start gap-4 lg:gap-8">
            <GroupCourse />
          </div>
        </div>
      </main>
    </div>
  );
}
