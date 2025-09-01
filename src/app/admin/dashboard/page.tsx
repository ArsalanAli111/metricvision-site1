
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
  LogIn,
  HelpCircle,
} from 'lucide-react';
import { UserActivityChart } from '@/components/admin/dashboard/user-activity-chart';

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


export default function AdminDashboardPage() {
  return (
    <div className="bg-muted/40">
      <div className="mx-auto w-full max-w-screen-xl">
        <main className="flex-1 p-4 sm:px-6 md:p-8">
          <div className="mb-8">
              <h1 className="text-3xl font-bold tracking-tight">Admin Dashboard</h1>
              <p className="text-lg text-muted-foreground">Welcome back, Admin!</p>
          </div>
          <div className="grid gap-6">
            {/* Quick Stats */}
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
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

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {/* User Activity Chart */}
              <UserActivityChart />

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
    </div>
  );
}
