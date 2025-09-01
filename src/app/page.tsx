
'use client';

import * as React from 'react';
import ProtectedRoute from '@/components/layout/protected-route';
import { ActivityChart } from '@/components/dashboard/activity-chart';
import { PlatformStats } from '@/components/dashboard/platform-stats';
import { RecentCourses } from '@/components/dashboard/recent-courses';
import { UpcomingSchedule } from '@/components/dashboard/upcoming-schedule';
import { Leaderboard } from '@/components/dashboard/leaderboard';
import { Achievements } from '@/components/dashboard/achievements';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { FileText, Bell, Star } from 'lucide-react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';

// --- Mock Data Types ---
interface Notification {
  icon: React.ElementType;
  title: string;
  description: string;
  time: string;
  read: boolean;
}

// --- Mock Data Generation ---
const generateDummyNotifications = (): Notification[] => [
  {
    icon: Bell,
    title: 'Upcoming Lesson Reminder',
    description: 'Your Spanish B2 Practice session with Maria Garcia is tomorrow at 12:00 PM.',
    time: '2h ago',
    read: false,
  },
  {
    icon: Star,
    title: 'New Achievement Unlocked!',
    description: 'You earned the "Perfect Week" badge for studying 7 days in a row.',
    time: '1d ago',
    read: false,
  },
  {
    icon: FileText,
    title: 'Course Update',
    description: 'A new module "Advanced Subjunctive" has been added to your Advanced Spanish course.',
    time: '3d ago',
    read: true,
  },
];

export default function DashboardPage() {
  const [isLoading, setIsLoading] = React.useState(true);
  const [notifications, setNotifications] = React.useState<Notification[]>([]);

  React.useEffect(() => {
    // Simulate fetching data
    // In a real app, this would be an API call:
    // const data = await fetch('/api/student/dashboard-summary');
    const timer = setTimeout(() => {
      setNotifications(generateDummyNotifications());
      setIsLoading(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  const renderNotificationSkeletons = () => {
    return Array.from({ length: 3 }).map((_, i) => (
      <div key={`skel-notify-${i}`} className="flex items-start gap-4 p-4">
        <Skeleton className="h-10 w-10 rounded-lg" />
        <div className="flex-1 space-y-2">
          <Skeleton className="h-5 w-3/4" />
          <Skeleton className="h-4 w-full" />
        </div>
        <Skeleton className="h-4 w-12" />
      </div>
    ));
  }

  return (
    <ProtectedRoute allowedRoles={['Student']}>
        <main className="flex-1 p-4 sm:px-6 md:p-8">
            <div className="mx-auto w-full max-w-screen-xl">
            <div className="mb-8">
                <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
                <p className="text-lg text-muted-foreground">Welcome back! Here&apos;s what&apos;s happening.</p>
            </div>
            <Tabs defaultValue="overview">
                <TabsList className="mb-6">
                <TabsTrigger value="overview">Overview</TabsTrigger>
                <TabsTrigger value="notifications">Notifications</TabsTrigger>
                </TabsList>
                <TabsContent value="overview">
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-8 lg:grid-cols-3">
                    {/* Column 1 */}
                    <div className="grid auto-rows-max items-start gap-6 md:gap-8 lg:col-span-1">
                    <ActivityChart />
                    <PlatformStats />
                    </div>
                    {/* Column 2 */}
                    <div className="grid auto-rows-max items-start gap-6 md:gap-8 lg:col-span-1">
                    <RecentCourses />
                    <Achievements />
                    </div>
                    {/* Column 3 */}
                    <div className="grid auto-rows-max items-start gap-6 md:gap-8 lg:col-span-1">
                    <UpcomingSchedule />
                    <Leaderboard />
                    </div>
                </div>
                </TabsContent>
                <TabsContent value="notifications">
                <Card className="rounded-2xl shadow-sm">
                    <CardHeader className="flex flex-row items-center justify-between">
                    <div>
                        <CardTitle>Notifications</CardTitle>
                        <CardDescription>Review your recent alerts and updates.</CardDescription>
                    </div>
                    <Button variant="outline">Mark all as read</Button>
                    </CardHeader>
                    <CardContent className="divide-y divide-border">
                    {isLoading ? renderNotificationSkeletons() : notifications.map((notification, index) => (
                        <div key={index} className={`flex items-start gap-4 p-4 ${!notification.read ? 'bg-accent/50' : ''}`}>
                        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                            <notification.icon className="h-6 w-6 text-primary" />
                        </div>
                        <div className="flex-1">
                            <p className="font-semibold">{notification.title}</p>
                            <p className="text-sm text-muted-foreground">{notification.description}</p>
                        </div>
                        <div className="text-right text-xs text-muted-foreground">
                            <p>{notification.time}</p>
                            {!notification.read && (
                            <div className="mt-2 flex justify-end">
                                <span className="flex h-2 w-2 rounded-full bg-primary"></span>
                            </div>
                            )}
                        </div>
                        </div>
                    ))}
                    </CardContent>
                </Card>
                </TabsContent>
            </Tabs>
            </div>
        </main>
    </ProtectedRoute>
  );
}
