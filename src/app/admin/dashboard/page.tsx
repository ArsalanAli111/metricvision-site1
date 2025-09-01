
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
  type LucideIcon,
} from 'lucide-react';
import { UserActivityChart } from '@/components/admin/dashboard/user-activity-chart';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import Image from 'next/image';
import { Skeleton } from '@/components/ui/skeleton';
import { getDashboardStats } from '@/ai/flows/dashboard-stats-flow';
import { useToast } from '@/hooks/use-toast';

// --- Type Definitions ---
interface DashboardStat {
  title: string;
  value: string;
  icon: string;
  change: string;
}

interface RecentActivity {
  user: { name: string; avatar: string; };
  action: string;
  time: string;
  icon: LucideIcon;
}

interface TrendingCourse {
    title: string;
    instructor: string;
    image: string;
    imageHint: string;
    change: string;
}

// --- Icon Mapping ---
const iconMap: { [key: string]: LucideIcon } = {
  Users: Users,
  BookOpen: BookOpen,
  Calendar: Calendar,
  MessageSquare: MessageSquare,
};

const activityIconMap: { [key: string]: LucideIcon } = {
    'enrolled': BookOpen,
    'logged in': LogIn,
    'support_query': HelpCircle,
    'completed': CheckCircle2
};


export default function AdminDashboardPage() {
  const [isLoading, setIsLoading] = React.useState(true);
  const [stats, setStats] = React.useState<DashboardStat[]>([]);
  const [recentActivities, setRecentActivities] = React.useState<RecentActivity[]>([]);
  const [trendingCourses, setTrendingCourses] = React.useState<TrendingCourse[]>([]);
  const { toast } = useToast();

  React.useEffect(() => {
    const fetchDashboardData = async () => {
      setIsLoading(true);
      try {
        // In a real app, you would fetch from multiple secure, role-based API endpoints.
        // Example:
        // const token = localStorage.getItem('authToken');
        // const statsPromise = fetch('/api/admin/dashboard-stats', { headers: { 'Authorization': `Bearer ${token}` } });
        // const activityPromise = fetch('/api/admin/recent-activity', { headers: { 'Authorization': `Bearer ${token}` } });
        // const coursesPromise = fetch('/api/admin/trending-courses', { headers: { 'Authorization': `Bearer ${token}` } });
        // const [statsRes, activityRes, coursesRes] = await Promise.all([statsPromise, activityPromise, coursesPromise]);
        // if(!statsRes.ok || !activityRes.ok || !coursesRes.ok) throw new Error("Failed to fetch dashboard data");
        // const statsData = await statsRes.json();
        // const activityData = await activityRes.json();
        // const courseData = await coursesRes.json();

        // For this prototype, we'll use a single Genkit flow to simulate the data fetching.
        const allData = await getDashboardStats();

        // Map icons for activities
        const mappedActivities = allData.recentActivities.map(act => ({
            ...act,
            icon: activityIconMap[act.type] || HelpCircle
        }));
        
        setStats(allData.stats);
        setRecentActivities(mappedActivities);
        setTrendingCourses(allData.trendingCourses);

      } catch (error) {
        console.error("Failed to fetch dashboard data:", error);
        toast({
            title: "Error",
            description: "Failed to load dashboard data. Please try again later.",
            variant: "destructive"
        })
      } finally {
        setIsLoading(false);
      }
    };
    
    fetchDashboardData();
  }, [toast]);

  return (
    <div className="flex-1 bg-muted/40">
      <main className="p-4 sm:px-6 md:p-8">
      <div className="mx-auto w-full max-w-screen-xl">
          <div className="mb-8">
            <h1 className="text-3xl font-bold tracking-tight">Admin Dashboard</h1>
            <p className="text-lg text-muted-foreground">Welcome back, Admin!</p>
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

    