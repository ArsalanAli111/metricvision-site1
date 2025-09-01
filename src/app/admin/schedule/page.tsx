import { AdminHeader } from '@/components/admin/layout/header';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Plus } from 'lucide-react';
import { ScheduleCalendar } from '@/components/schedule/schedule-calendar';
import { CalendarView } from '@/components/schedule/calendar-view';

export default function AdminSchedulePage() {
  return (
    <div className="flex h-full flex-col bg-muted/40">
      <AdminHeader title="Schedule Management" />
      <main className="flex-1 p-4 sm:px-6 md:p-8">
         <div className="grid grid-cols-1 gap-8">
            <CalendarView />
        </div>
      </main>
      <Button className="fixed bottom-8 right-8 h-16 w-16 rounded-full shadow-lg">
            <Plus className="h-8 w-8" />
            <span className="sr-only">Add new event</span>
      </Button>
    </div>
  );
}
