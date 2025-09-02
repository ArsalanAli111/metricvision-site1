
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
  TrendingUp,
  Activity,
  DollarSign,
  type LucideIcon,
} from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { useAuth } from '@/context/auth-context';
import { getInstructorDashboardData } from '@/lib/firebase/services/firestore';
import type { InstructorDashboardData } from '@/types';
import { useToast } from '@/hooks/use-toast';
import { Skeleton } from '@/components/ui/skeleton';


const iconMap: { [key: string]: LucideIcon } = {
  BookOpen,
  Users,
  DollarSign,
  MessageSquare,
};


export default function InstructorDashboardPage() {
  const { user } = useAuth();
  const { toast } = useToast();
  const [isLoading, setIsLoading] = React.useState(true);
  const [data, setData] = React.useState<InstructorDashboardData | null>(null);

  React.useEffect(() => {
    const fetchDashboardData = async () => {
        if (!user?.email) return;

        setIsLoading(true);
        try {
            const dashboardData = await getInstructorDashboardData(user.email);
            setData(dashboardData);
        } catch (error) {
            console.error("Failed to fetch instructor dashboard data:", error);
            toast({
                title: "Error Loading Data",
                description: "Could not load your dashboard data from Firestore.",
                variant: "destructive"
            });
        } finally {
            setIsLoading(false);
        }
    };
    
    if (user?.email) {
      fetchDashboardData();
    }
  }, [user, toast]);
  

  return (
    <div className="flex-1 bg-muted/40">
      <main className="p-4 sm:px-6 md:p-8">
        <div className="mx-auto w-full max-w-screen-xl">
          <div className="mb-8">
            <h1 className="text-3xl font-bold tracking-tight">
              Instructor Dashboard
            </h1>
            <p className="text-lg text-muted-foreground">
              Welcome back, {data?.instructorName || '...'}!
            </p>
          </div>
          <div className="grid gap-6">
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {isLoading || !data ? (
                Array.from({ length: 4 }).map((_, i) => (
                    <Card key={i}><CardHeader><Skeleton className="h-5 w-24" /><Skeleton className="h-5 w-5" /></CardHeader><CardContent><Skeleton className="h-7 w-16 mb-2" /><Skeleton className="h-4 w-32" /></CardContent></Card>
                ))
              ) : (
                data.stats.map((stat) => {
                    const Icon = iconMap[stat.icon] || BookOpen;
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

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
              <Card className="lg:col-span-2">
                <CardHeader>
                  <CardTitle className='flex items-center gap-2'>
                    <Activity className='h-5 w-5' />
                    Recent Student Activity
                  </CardTitle>
                  <CardDescription>
                    Latest progress from students in your courses.
                  </CardDescription>
                </CardHeader>
                <CardContent className="grid gap-6">
                  {isLoading || !data ? (
                     Array.from({ length: 3 }).map((_, i) => (
                        <div key={i} className="flex items-center gap-4"><Skeleton className="h-10 w-10 rounded-full" /><div className="flex-1 space-y-1"><Skeleton className="h-4 w-3/4" /><Skeleton className="h-3 w-1/2" /></div><div className="text-right space-y-1"><Skeleton className="h-3 w-16" /><Skeleton className="h-4 w-24" /></div></div>
                     ))
                  ) : (
                    data.recentStudentActivity.map((activity, index) => (
                        <div key={index} className="flex items-center gap-4">
                        <Avatar className="h-10 w-10">
                            <AvatarImage
                            src={activity.student.avatar}
                            alt={activity.student.name}
                            />
                            <AvatarFallback>
                            {activity.student.name.charAt(0)}
                            </AvatarFallback>
                        </Avatar>
                        <div className="flex-1">
                            <p className="text-sm">
                            <span className="font-semibold">
                                {activity.student.name}
                            </span>{' '}
                            {activity.action}
                            </p>
                            <p className="text-sm text-muted-foreground">
                            in <span className="font-medium text-foreground">{activity.course}</span>
                            </p>
                        </div>
                        <div className="text-right">
                            <p className="text-xs text-muted-foreground">
                                {activity.time}
                            </p>
                            <div className="flex items-center justify-end gap-2 mt-1">
                                <Progress value={activity.progress} className="h-2 w-20" />
                                <span className="text-xs font-semibold">{activity.progress}%</span>
                            </div>
                        </div>
                        </div>
                    ))
                  )}
                </CardContent>
              </Card>

              <div className="grid auto-rows-max gap-6">
                 <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <Calendar className="h-5 w-5" />
                            Upcoming Classes
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="grid gap-4">
                        {isLoading || !data ? (
                            Array.from({ length: 2 }).map((_, i) => (
                                <div key={i} className="flex items-center justify-between"><div className="space-y-1"><Skeleton className="h-4 w-32" /><Skeleton className="h-3 w-20" /></div><Skeleton className="h-9 w-16" /></div>
                            ))
                        ) : (
                            data.upcomingClasses.map(c => (
                                <div key={c.course} className="flex items-center justify-between">
                                    <div>
                                        <p className="font-semibold">{c.course}</p>
                                        <p className="text-sm text-muted-foreground">{c.time}</p>
                                    </div>
                                    <Button variant="outline" size="sm">Join</Button>
                                </div>
                            ))
                        )}
                    </CardContent>
                </Card>
                 <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <TrendingUp className="h-5 w-5" />
                            Course Performance
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="grid gap-3">
                         {isLoading || !data ? (
                             Array.from({ length: 3 }).map((_, i) => (
                                <div key={i} className="flex items-center justify-between"><Skeleton className="h-4 w-24" /><Skeleton className="h-4 w-12" /></div>
                             ))
                         ) : (
                            <>
                                <div className="flex items-center justify-between">
                                    <p className="font-medium">Avg. Completion</p>
                                    <span className="font-semibold text-green-600">{data.coursePerformance.avgCompletion}%</span>
                                </div>
                                <div className="flex items-center justify-between">
                                    <p className="font-medium">Avg. Score</p>
                                <span className="font-semibold text-green-600">{data.coursePerformance.avgScore}%</span>
                                </div>
                                <div className="flex items-center justify-between">
                                    <p className="font-medium">Student Engagement</p>
                                    <span className="font-semibold text-green-600">{data.coursePerformance.engagement}</span>
                                </div>
                            </>
                         )}
                    </CardContent>
                </Card>
              </div>

            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
