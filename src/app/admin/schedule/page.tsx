import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';
import { CalendarView } from '@/components/schedule/calendar-view';

export default function AdminSchedulePage() {
  return (
    <div className="flex-1 bg-muted/40">
      <main className="p-4 sm:px-6 md:p-8">
        <div className="mx-auto w-full max-w-screen-xl">
            <div className="mb-8 flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Schedule</h1>
                    <p className="text-lg text-muted-foreground">Manage all scheduled events.</p>
                </div>
                <Button>
                    <Plus className="mr-2 h-5 w-5" />
                    New Event
                </Button>
            </div>
            <div className="grid grid-cols-1 gap-8">
                <CalendarView />
            </div>
        </div>
      </main>
    </div>
  );
}
