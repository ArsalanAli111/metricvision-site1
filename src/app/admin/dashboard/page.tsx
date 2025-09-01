
'use client';

import * as React from 'react';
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
  TrendingUp,
  Server,
  CheckCircle2,
  ChevronLeft,
  type LucideIcon,
} from 'lucide-react';
import { UserActivityChart } from '@/components/admin/dashboard/user-activity-chart';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Skeleton } from '@/components/ui/skeleton';
import { getDashboardStats, DashboardStat } from '@/ai/flows/dashboard-stats-flow';
import { useToast } from '@/hooks/use-toast';

const iconMap: { [key: string]: LucideIcon } = {
  Users: Users,
  BookOpen: BookOpen,
  Calendar: Calendar,
  MessageSquare: MessageSquare,
};

const initialRecentActivities = [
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

const initialTrendingCourses = [
    {
        title: 'Italian for Travelers',
        instructor: 'Giulia Rossi',
        image: 'https://picsum.photos/seed/course4/200/120',
        imageHint: 'italy coast',
        change: '+25% this week'
    },
    {
        title: 'Japanese N5: Intro to Kanji',
        instructor: 'Yuki Tanaka',
        image: 'https://picsum.photos/seed/course5/200/120',
        imageHint: 'japan temple',
        change: '+18% this week'
    }
]

export default function AdminDashboardPage() {
  const [isLoading, setIsLoading] = React.useState(true);
  const [stats, setStats] = React.useState<DashboardStat[]>([]);
  const [recentActivities, setRecentActivities] = React.useState<typeof initialRecentActivities>([]);
  const [trendingCourses, setTrendingCourses] = React.useState<typeof initialTrendingCourses>([]);
  const { toast } = useToast();

  React.useEffect(() => {
    const fetchStats = async () => {
      try {
        setIsLoading(true);
        const fetchedStats = await getDashboardStats();
        setStats(fetchedStats);
        setRecentActivities(initialRecentActivities);
        setTrendingCourses(initialTrendingCourses);
      } catch (error) {
        console.error("Failed to fetch dashboard stats:", error);
        toast({
            title: "Error",
            description: "Failed to load dashboard data.",
            variant: "destructive"
        })
      } finally {
        setIsLoading(false);
      }
    };
    
    fetchStats();
  }, [toast]);

  return (
    <div className="flex-1 bg-muted/40">
      <main className="p-4 sm:px-6 md:p-8">
      <div className="mx-auto w-full max-w-screen-xl">
          <div className="mb-8 flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold tracking-tight">Admin Dashboard</h1>
              <p className="text-lg text-muted-foreground">Welcome back, Admin!</p>
            </div>
            <Button asChild variant="outline">
              <Link href="/">
                <ChevronLeft className="mr-2 h-4 w-4" />
                Back to App
              </Link>
            </Button>
          </div>
          <div className="grid gap-6">
            {/* Quick Stats */}
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {isLoading ? (
                  Array.from({ length: 4 }).map((_, i) => (
                    <Card key={i}>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                           <Skeleton className="h-5 w-24" />
                           <Skeleton className="h-5 w-5" />
                        </CardHeader>
                        <CardContent>
                           <Skeleton className="h-7 w-16 mb-2" />
                           <Skeleton className="h-4 w-32" />
                        </CardContent>
                    </Card>
                  ))
              ) : (
                stats.map((stat) => {
                    const Icon = iconMap[stat.icon] || Users;
                    return (
                        <Card key={stat.title}>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">
                            {stat.title}
                            </CardTitle>
                            <Icon className="h-5 w-5 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{stat.value}</div>
                            <p className="text-xs text-muted-foreground">
                            {stat.change}
                            </p>
                        </CardContent>
                        </Card>
                    )
                })
              )}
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
                  {isLoading ? (
                    Array.from({length: 4}).map((_, i) => (
                        <div key={i} className="flex items-center gap-4">
                            <Skeleton className="h-10 w-10 rounded-full" />
                            <div className="flex-1 space-y-1">
                                <Skeleton className="h-4 w-full" />
                                <Skeleton className="h-3 w-24" />
                            </div>
                        </div>
                    ))
                  ) : (
                    recentActivities.map((activity, index) => (
                        <div key={index} className="flex items-center gap-4">
                        <Avatar className="h-10 w-10">
                                <AvatarImage src={activity.user.avatar} alt={activity.user.name} />
                                <AvatarFallback>{activity.user.name.charAt(0)}</AvatarFallback>
                            </Avatar>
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
                    ))
                  )}
                </CardContent>
              </Card>
            </div>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <TrendingUp className="h-5 w-5" />
                            Trending Courses
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="grid gap-4">
                        {isLoading ? (
                            Array.from({length: 2}).map((_, i) => (
                                <div key={i} className="flex items-center gap-4">
                                    <Skeleton className="h-[60px] w-[100px] rounded-md" />
                                    <div className="flex-1 space-y-1">
                                        <Skeleton className="h-5 w-3/4" />
                                        <Skeleton className="h-4 w-1/2" />
                                    </div>
                                </div>
                            ))
                        ) : (
                            trendingCourses.map(course => (
                                <div key={course.title} className="flex items-center gap-4">
                                    <Image src={course.image} alt={course.title} width={100} height={60} className="rounded-md object-cover" data-ai-hint={course.imageHint} />
                                    <div className="flex-1">
                                        <p className="font-semibold">{course.title}</p>
                                        <p className="text-sm text-muted-foreground">{course.change}</p>
                                    </div>
                                </div>
                            ))
                        )}
                    </CardContent>
                </Card>
                 <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <Server className="h-5 w-5" />
                            System Health
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="grid gap-3">
                        <div className="flex items-center justify-between">
                            <p className="font-medium">API Status</p>
                            <div className="flex items-center gap-2 text-green-600">
                                <CheckCircle2 className="h-5 w-5" />
                                <span className="font-semibold">Operational</span>
                            </div>
                        </div>
                         <div className="flex items-center justify-between">
                            <p className="font-medium">Database</p>
                            <div className="flex items-center gap-2 text-green-600">
                                <CheckCircle2 className="h-5 w-5" />
                                <span className="font-semibold">Connected</span>
                            </div>
                        </div>
                         <div className="flex items-center justify-between">
                            <p className="font-medium">Server Load</p>
                             <div className="flex items-center gap-2">
                                <span className="font-semibold text-green-600">15%</span>
                                <div className="h-2 w-24 rounded-full bg-muted">
                                    <div className="h-full w-[15%] rounded-full bg-green-500"></div>
                                </div>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
