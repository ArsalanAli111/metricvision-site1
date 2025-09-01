
'use client';

import * as React from 'react';
import { Header } from '@/components/layout/header';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Plus } from 'lucide-react';
import { ScheduleCalendar } from '@/components/schedule/schedule-calendar';
import { UpcomingLessons } from '@/components/schedule/upcoming-lessons';
import { CalendarView } from '@/components/schedule/calendar-view';

export default function SchedulePage() {
  // State for the calendar view can be managed within the respective components
  // as they are already client components. No top-level state needed here unless
  // we want to sync the calendar date with the upcoming lessons list, which is
  // a good future enhancement.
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
                    <CalendarView />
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
                        {/* The calendar component is already dynamic and can handle its own state */}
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
