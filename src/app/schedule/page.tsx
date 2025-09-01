
'use client';

import * as React from 'react';
import { Header } from '@/components/layout/header';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Plus } from 'lucide-react';
import { ScheduleCalendar } from '@/components/schedule/schedule-calendar';
import { UpcomingLessons } from '@/components/schedule/upcoming-lessons';
import { CalendarView, ScheduleItem } from '@/components/schedule/calendar-view';
import { Skeleton } from '@/components/ui/skeleton';

const generateDummyEvents = (): ScheduleItem[] => ([
    {
      id: 'event-1',
      day: '23',
      time: '10:00 - 11:00',
      course: 'Spanish B2',
      level: 'Advanced',
      mentorAvatar: 'https://picsum.photos/id/1027/100/100',
      mentorName: 'Maria Garcia',
      bgColor: 'bg-purple-100 dark:bg-purple-900/40',
      borderColor: 'border-purple-500',
    },
    {
      id: 'event-2',
      day: '25',
      time: '14:30 - 15:30',
      course: 'French A1',
      level: 'Beginner',
      mentorAvatar: 'https://picsum.photos/id/1005/100/100',
      mentorName: 'Jean Dupont',
      bgColor: 'bg-blue-100 dark:bg-blue-900/40',
      borderColor: 'border-blue-500',
    },
    {
      id: 'event-3',
      day: '25',
      time: '16:00 - 17:00',
      course: 'German B1',
      level: 'Intermediate',
      mentorAvatar: 'https://picsum.photos/id/1011/100/100',
      mentorName: 'Klaus Mueller',
      bgColor: 'bg-green-100 dark:bg-green-900/40',
      borderColor: 'border-green-500',
    },
]);

export default function SchedulePage() {
  const [events, setEvents] = React.useState<ScheduleItem[]>([]);
  const [isLoading, setIsLoading] = React.useState(true);

  React.useEffect(() => {
    // Simulate fetching events
    const timer = setTimeout(() => {
      setEvents(generateDummyEvents());
      setIsLoading(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  const handleEventClick = (event: ScheduleItem) => {
    console.log('Event clicked:', event);
    // Here you would typically open a dialog to edit or view the event
  };
  
  const renderCalendarSkeleton = () => (
    <Card className="rounded-2xl shadow-sm">
      <CardContent className="p-0">
        <div className="flex items-center justify-between border-b p-4">
          <div className="flex items-center gap-2">
            <Skeleton className="h-9 w-20" />
            <Skeleton className="h-9 w-9" />
            <Skeleton className="h-9 w-9" />
          </div>
          <Skeleton className="h-6 w-32" />
        </div>
        <Skeleton className="h-[768px] w-full" />
      </CardContent>
    </Card>
  );

  return (
    <div className="flex min-h-screen w-full flex-col bg-background">
      <Header />
      <main className="flex-1 p-4 sm:px-6 md:p-8">
        <div className="mx-auto w-full max-w-screen-xl">
          <Tabs defaultValue="week">
            <div className="mb-8 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
                <div>
                <h1 className="text-3xl font-bold tracking-tight">My Schedule</h1>
                <p className="text-lg text-muted-foreground">
                    Plan and manage your language lessons.
                </p>
                </div>
                <div className="flex w-full flex-col items-start gap-4 sm:w-auto sm:flex-row sm:items-center">
                    <TabsList className="grid w-full grid-cols-2 sm:w-auto">
                        <TabsTrigger value="week">Week</TabsTrigger>
                        <TabsTrigger value="month">Month</TabsTrigger>
                    </TabsList>
                </div>
            </div>
            
            <TabsContent value="week">
                <div className="grid grid-cols-1 gap-8 md:grid-cols-[1fr_auto]">
                  <div className="min-w-0">
                    {isLoading ? renderCalendarSkeleton() : <CalendarView events={events} onEventClick={handleEventClick} />}
                  </div>

                  {/* Right Sidebar */}
                  <div className="w-full shrink-0 md:w-[320px]">
                    <div className="grid auto-rows-max items-start gap-6">
                      <Card className="rounded-2xl shadow-sm">
                          <CardHeader>
                          <CardTitle>Calendar</CardTitle>
                          </CardHeader>
                          <CardContent>
                          <ScheduleCalendar />
                          </CardContent>
                      </Card>
                      <UpcomingLessons />
                    </div>
                  </div>
                </div>
            </TabsContent>
             <TabsContent value="month">
                <Card className="rounded-2xl shadow-sm">
                    <CardContent className="flex justify-center p-4">
                        <ScheduleCalendar />
                    </CardContent>
                </Card>
            </TabsContent>
          </Tabs>
        </div>
      </main>
        <Button className="fixed bottom-8 right-8 h-16 w-16 rounded-full shadow-lg">
            <Plus className="h-8 w-8" />
            <span className="sr-only">Add new session</span>
        </Button>
    </div>
  );
}
