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
      <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
        <div className="mx-auto w-full max-w-screen-xl">
          <div className="grid gap-4 md:grid-cols-2 md:gap-8 lg:grid-cols-3">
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
            <div className="grid auto-rows-max items-start gap-4 lg:col-span-1 lg:gap-8 md:col-span-2">
              <GroupCourse />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
