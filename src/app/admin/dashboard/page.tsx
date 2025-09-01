import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Users,
  BookOpen,
  Calendar,
  MessageSquare,
  Activity,
  LogIn,
  HelpCircle,
  Clock,
} from 'lucide-react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { AdminHeader } from '@/components/admin/layout/header';
import {
  ChartContainer,
  ChartTooltipContent,
  type ChartConfig,
} from '@/components/ui/chart';
import { BarChart, Bar, ResponsiveContainer, XAxis, YAxis, Tooltip } from 'recharts';

const stats = [
  {
    title: 'Total Users',
    value: '1,250',
    icon: Users,
    change: '+12.5%',
  },
  {
    title: 'Active Courses',
    value: '48',
    icon: BookOpen,
    change: '+5',
  },
  {
    title: 'Upcoming Events',
    value: '12',
    icon: Calendar,
    change: '-2',
  },
  {
    title: 'Support Queries',
    value: '6',
    icon: MessageSquare,
    change: '+3',
  },
];

const recentActivities = [
  {
    user: {
      name: 'Klaus Mueller',
      avatar: 'https://picsum.photos/id/1011/100/100',
    },
    action: 'enrolled in "Advanced Spanish"',
    time: '2 minutes ago',
    icon: BookOpen,
  },
  {
    user: {
      name: 'Giulia Rossi',
      avatar: 'https://picsum.photos/id/1025/100/100',
    },
    action: 'logged in',
    time: '15 minutes ago',
    icon: LogIn,
  },
  {
    user: {
      name: 'Yuki Tanaka',
      avatar: 'https://picsum.photos/id/1035/100/100',
    },
    action: 'submitted a support query',
    time: '1 hour ago',
    icon: HelpCircle,
  },
  {
    user: {
      name: 'Jean Dupont',
      avatar: 'https://picsum.photos/id/1005/100/100',
    },
    action: 'completed "Beginner French"',
    time: '3 hours ago',
    icon: BookOpen,
  },
];

const userActivityData = [
  { day: 'Mon', users: 150 },
  { day: 'Tue', users: 200 },
  { day: 'Wed', users: 180 },
  { day: 'Thu', users: 220 },
  { day: 'Fri', users: 250 },
  { day: 'Sat', users: 300 },
  { day: 'Sun', users: 280 },
];
const chartConfig = {
  users: {
    label: 'Active Users',
    color: 'hsl(var(--primary))',
  },
} satisfies ChartConfig;

export default function AdminDashboardPage() {
  return (
    <div className="flex h-full flex-col bg-muted/40">
      <AdminHeader title="Dashboard" />
      <main className="flex-1 p-4 sm:px-6 md:p-8">
        <div className="grid gap-6">
          {/* Quick Stats */}
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {stats.map((stat) => (
              <Card key={stat.title}>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">
                    {stat.title}
                  </CardTitle>
                  <stat.icon className="h-5 w-5 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{stat.value}</div>
                  <p className="text-xs text-muted-foreground">
                    {stat.change} from last month
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            {/* User Activity Chart */}
            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle>User Activity</CardTitle>
                <CardDescription>Daily active users this week.</CardDescription>
              </CardHeader>
              <CardContent className="pl-2">
                <div className="h-[300px] w-full">
                  <ChartContainer config={chartConfig} className="h-full w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={userActivityData} margin={{ top: 20, right: 20, left: -10, bottom: 0 }}>
                        <XAxis
                          dataKey="day"
                          stroke="#888888"
                          fontSize={12}
                          tickLine={false}
                          axisLine={false}
                        />
                        <YAxis
                          stroke="#888888"
                          fontSize={12}
                          tickLine={false}
                          axisLine={false}
                          tickFormatter={(value) => `${value}`}
                        />
                        <Tooltip
                          cursor={{ fill: 'hsl(var(--primary)/0.1)' }}
                          content={<ChartTooltipContent indicator="dot" />}
                        />
                        <Bar
                          dataKey="users"
                          fill="hsl(var(--primary))"
                          radius={[4, 4, 0, 0]}
                        />
                      </BarChart>
                    </ResponsiveContainer>
                  </ChartContainer>
                </div>
              </CardContent>
            </Card>

            {/* Recent Activity */}
            <Card>
              <CardHeader>
                <CardTitle>Recent Activity</CardTitle>
              </CardHeader>
              <CardContent className="grid gap-4">
                {recentActivities.map((activity, index) => (
                  <div key={index} className="flex items-center gap-4">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                      <activity.icon className="h-5 w-5 text-primary" />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm">
                        <span className="font-semibold">
                          {activity.user.name}
                        </span>{' '}
                        {activity.action}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {activity.time}
                      </p>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}
