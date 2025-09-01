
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
} from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';

const stats = [
  {
    title: 'Active Courses',
    value: '3',
    icon: BookOpen,
    change: '+1 this month',
  },
  {
    title: 'Total Students',
    value: '469',
    icon: Users,
    change: '+32 this month',
  },
  {
    title: 'Total Earnings',
    value: '$8,450',
    icon: DollarSign,
    change: '+15% this month',
  },
  {
    title: 'Unread Messages',
    value: '4',
    icon: MessageSquare,
    change: 'From Klaus Mueller',
  },
];

const recentStudentActivity = [
  {
    student: {
      name: 'Olivia Martin',
      avatar: 'https://i.pravatar.cc/150?u=a042581f4e29026704d',
    },
    action: 'completed "Lesson 5: Subjunctive Tense"',
    course: 'Advanced Spanish',
    progress: 80,
    time: '15 minutes ago',
  },
  {
    student: {
      name: 'Yuki Tanaka',
      avatar: 'https://picsum.photos/id/1035/100/100',
    },
    action: 'scored 95% on "Kanji Quiz 1"',
    course: 'Japanese N5',
    progress: 30,
    time: '1 hour ago',
  },
  {
    student: {
      name: 'Jean Dupont',
      avatar: 'https://picsum.photos/id/1005/100/100',
    },
    action: 'started "Lesson 1: Greetings"',
    course: 'Beginner French',
    progress: 5,
    time: '3 hours ago',
  },
];

const upcomingClasses = [
    {
        time: '12:00 PM Today',
        course: 'Advanced Spanish Practice',
        type: 'Group Session',
    },
    {
        time: '2:30 PM Tomorrow',
        course: 'Beginner French Review',
        type: '1-on-1',
    },
];

export default function InstructorDashboardPage() {
  return (
    <div className="flex-1 bg-muted/40">
      <main className="p-4 sm:px-6 md:p-8">
        <div className="mx-auto w-full max-w-screen-xl">
          <div className="mb-8">
            <h1 className="text-3xl font-bold tracking-tight">
              Instructor Dashboard
            </h1>
            <p className="text-lg text-muted-foreground">
              Welcome back, Maria!
            </p>
          </div>
          <div className="grid gap-6">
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
                      {stat.change}
                    </p>
                  </CardContent>
                </Card>
              ))}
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
                  {recentStudentActivity.map((activity, index) => (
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
                  ))}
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
                        {upcomingClasses.map(c => (
                             <div key={c.course} className="flex items-center justify-between">
                                <div>
                                    <p className="font-semibold">{c.course}</p>
                                    <p className="text-sm text-muted-foreground">{c.time}</p>
                                </div>
                                <Button variant="outline" size="sm">Join</Button>
                            </div>
                        ))}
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
                        <div className="flex items-center justify-between">
                            <p className="font-medium">Avg. Completion</p>
                             <span className="font-semibold text-green-600">82%</span>
                        </div>
                         <div className="flex items-center justify-between">
                            <p className="font-medium">Avg. Score</p>
                           <span className="font-semibold text-green-600">88%</span>
                        </div>
                         <div className="flex items-center justify-between">
                            <p className="font-medium">Student Engagement</p>
                            <span className="font-semibold text-green-600">High</span>
                        </div>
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
