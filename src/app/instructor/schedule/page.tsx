
'use client';

import * as React from 'react';
import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';
import { CalendarView, ScheduleItem } from '@/components/schedule/calendar-view';
import { useToast } from '@/hooks/use-toast';
import { InstructorEventFormDialog, InstructorEventFormValues } from '@/components/instructor/schedule/event-form-dialog';
import { DeleteEventDialog } from '@/components/instructor/schedule/delete-event-dialog';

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


export default function InstructorSchedulePage() {
    const [events, setEvents] = React.useState<ScheduleItem[]>([]);
    const [isLoading, setIsLoading] = React.useState(true);
    const [selectedEvent, setSelectedEvent] = React.useState<ScheduleItem | null>(null);
    const [isFormOpen, setIsFormOpen] = React.useState(false);
    const [isDeleteAlertOpen, setIsDeleteAlertOpen] = React.useState(false);
    const { toast } = useToast();

    React.useEffect(() => {
        // Simulate fetching events
        const timer = setTimeout(() => {
            setEvents(generateDummyEvents());
            setIsLoading(false);
        }, 1500);
        return () => clearTimeout(timer);
    }, []);

    const handleAddEvent = () => {
        setSelectedEvent(null);
        setIsFormOpen(true);
    };
    
    const handleEditEvent = (event: ScheduleItem) => {
        setSelectedEvent(event);
        setIsFormOpen(true);
    };
    
    const handleDeleteEvent = (event: ScheduleItem) => {
        setSelectedEvent(event);
        setIsDeleteAlertOpen(true);
    };

    const onEventFormSave = (data: InstructorEventFormValues) => {
        if (selectedEvent) {
            // Update event logic here
            setEvents(events.map(e => e.id === selectedEvent.id ? { ...selectedEvent, ...data, course: data.title, day: new Date(data.date).getDate().toString() } : e));
            toast({ title: "Event updated successfully!" });
        } else {
            // Add new event logic here
            const newEvent: ScheduleItem = {
                id: `event_${Date.now()}`,
                day: new Date(data.date).getDate().toString(),
                time: data.time,
                course: data.title,
                level: data.level,
                mentorName: 'Maria Garcia', // Logged in instructor
                mentorAvatar: 'https://i.pravatar.cc/150?u=instructor1',
                bgColor: 'bg-yellow-100 dark:bg-yellow-900/40',
                borderColor: 'border-yellow-500',
            };
            setEvents([...events, newEvent]);
            toast({ title: "Event created successfully!" });
        }
        setIsFormOpen(false);
        setSelectedEvent(null);
    };

    const onEventDelete = () => {
        if (selectedEvent) {
            setEvents(events.filter(e => e.id !== selectedEvent.id));
            toast({ title: "Event deleted successfully!", variant: 'destructive' });
        }
        setIsDeleteAlertOpen(false);
        setSelectedEvent(null);
    };

  return (
    <>
      <InstructorEventFormDialog
        isOpen={isFormOpen}
        onOpenChange={setIsFormOpen}
        onSave={onEventFormSave}
        event={selectedEvent}
      />
      <DeleteEventDialog
        isOpen={isDeleteAlertOpen}
        onOpenChange={setIsDeleteAlertOpen}
        onDelete={onEventDelete}
        event={selectedEvent}
      />
      <div className="flex-1 bg-muted/40">
        <main className="p-4 sm:px-6 md:p-8">
          <div className="mx-auto w-full max-w-screen-xl">
              <div className="mb-8 flex items-center justify-between">
                  <div>
                      <h1 className="text-3xl font-bold tracking-tight">My Schedule</h1>
                      <p className="text-lg text-muted-foreground">Manage your teaching schedule and appointments.</p>
                  </div>
                  <Button onClick={handleAddEvent}>
                      <Plus className="mr-2 h-5 w-5" />
                      Add Event
                  </Button>
              </div>
              <div className="grid grid-cols-1 gap-8">
                  <CalendarView
                    events={events}
                    onEventClick={handleEditEvent}
                  />
              </div>
          </div>
        </main>
      </div>
    </>
  );
}
