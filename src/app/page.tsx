import {
  SidebarProvider,
  Sidebar,
  SidebarInset,
} from '@/components/ui/sidebar';
import { AppSidebar } from '@/components/layout/sidebar';
import { Header } from '@/components/dashboard/header';
import KpiCard from '@/components/dashboard/kpi-card';
import { OverviewChart } from '@/components/dashboard/overview-chart';
import { RevenueChart } from '@/components/dashboard/revenue-chart';
import { ActivityLog } from '@/components/dashboard/activity-log';
import { AiInsights } from '@/components/dashboard/ai-insights';
import { DollarSign, Users, CreditCard, Activity } from 'lucide-react';

export default function DashboardPage() {
  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
        <div className="flex h-full flex-col">
          <Header />
          <main className="flex-1 overflow-y-auto p-4 md:p-6 lg:p-8">
            <div className="grid gap-6">
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-4">
                <KpiCard
                  title="Total Revenue"
                  value="$45,231.89"
                  change="+20.1% from last month"
                  icon={DollarSign}
                />
                <KpiCard
                  title="Subscriptions"
                  value="+2350"
                  change="+180.1% from last month"
                  icon={Users}
                />
                <KpiCard
                  title="Sales"
                  value="+12,234"
                  change="+19% from last month"
                  icon={CreditCard}
                />
                <KpiCard
                  title="Active Now"
                  value="+573"
                  change="+201 since last hour"
                  icon={Activity}
                />
              </div>

              <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                <OverviewChart />
                <RevenueChart />
              </div>

              <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
                <div className="lg:col-span-2">
                  <ActivityLog />
                </div>
                <div className="lg:col-span-1">
                  <AiInsights />
                </div>
              </div>
            </div>
          </main>
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}
