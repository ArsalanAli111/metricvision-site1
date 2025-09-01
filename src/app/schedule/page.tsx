import { Header } from '@/components/layout/header';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Plus, ChevronLeft, ChevronRight } from 'lucide-react';
import { ScheduleCalendar } from '@/components/schedule/schedule-calendar';
import { UpcomingLessons } from '@/components/schedule/upcoming-lessons';
import { CalendarView } from '@/components/schedule/calendar-view';

export default function SchedulePage() {
  return (
    <div className="flex min-h-screen w-full flex-col bg-muted/40">
      <Header />
      <main className="flex-1 p-4 sm:px-6 md:gap-8 md:p-8">
        <div className="mx-auto w-full max-w-screen-xl">
          <div className="mb-8 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <h1 className="text-3xl font-bold tracking-tight">My Schedule</h1>
              <p className="text-lg text-muted-foreground">
                Plan and manage your language lessons.
              </p>
            </div>
            <div className="flex w-full flex-col items-start gap-4 sm:w-auto sm:flex-row sm:items-center">
              <div className="flex items-center gap-2">
                  <Button variant="outline" size="icon">
                      <ChevronLeft className="h-4 w-4" />
                  </Button>
                  <span className="text-lg font-semibold">October 2024</span>
                  <Button variant="outline" size="icon">
                      <ChevronRight className="h-4 w-4" />
                  </Button>
              </div>
              <Tabs defaultValue="week" className="w-full sm:w-auto">
                <TabsList className="grid w-full grid-cols-3 sm:w-auto">
                  <TabsTrigger value="day">Day</TabsTrigger>
                  <TabsTrigger value="week">Week</TabsTrigger>
                  <TabsTrigger value="month">Month</TabsTrigger>
                </TabsList>
              </Tabs>
            </div>
          </div>

          <div className="grid gap-8 md:grid-cols-[1fr_320px]">
            {/* Main Content: Calendar View */}
            <div className="grid auto-rows-max items-start gap-6">
              <CalendarView />
            </div>

            {/* Right Sidebar */}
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
      </main>
        <Button className="fixed bottom-8 right-8 h-16 w-16 rounded-full shadow-lg">
            <Plus className="h-8 w-8" />
            <span className="sr-only">Add new session</span>
        </Button>
    </div>
  );
}
