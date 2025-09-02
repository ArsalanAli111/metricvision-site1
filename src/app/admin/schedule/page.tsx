
'use client';

import * as React from 'react';
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
  } from '@/components/ui/dropdown-menu';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { MoreHorizontal, PlusCircle } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { format } from 'date-fns';
import { EventFormDialog, EventFormValues } from '@/components/admin/schedule/event-form-dialog';
import { DeleteEventDialog } from '@/components/admin/schedule/delete-event-dialog';
import { Skeleton } from '@/components/ui/skeleton';
import { Pagination, PaginationContent, PaginationItem, PaginationLink, PaginationNext, PaginationPrevious } from '@/components/ui/pagination';

const generateDummyEvents = () => {
    return Array.from({ length: 25 }, (_, i) => ({
        id: `event_${i + 1}`,
        title: `Language Workshop ${i + 1}`,
        description: `An interactive workshop for level ${i % 3 === 0 ? 'Beginner' : i % 3 === 1 ? 'Intermediate' : 'Advanced'}.`,
        date: format(new Date(2024, 10, 25 + i), 'yyyy-MM-dd'),
        time: `${10 + (i % 8)}:00`,
        location: i % 2 === 0 ? 'Online' : `Room ${101 + i}`,
        instructor: `Instructor ${i % 5 + 1}`,
        maxParticipants: 20 + i * 5,
        status: ['Upcoming', 'Completed', 'Cancelled'][i % 3],
        image: `https://picsum.photos/seed/event${i+1}/150/100`
    }));
};

type Event = ReturnType<typeof generateDummyEvents>[0];
const ITEMS_PER_PAGE = 10;

export default function AdminSchedulePage() {
  const [events, setEvents] = React.useState<Event[]>([]);
  const [isLoading, setIsLoading] = React.useState(true);
  const [selectedEvent, setSelectedEvent] = React.useState<Event | null>(null);
  const [isFormOpen, setIsFormOpen] = React.useState(false);
  const [isDeleteAlertOpen, setIsDeleteAlertOpen] = React.useState(false);
  const { toast } = useToast();
  const [currentPage, setCurrentPage] = React.useState(1);

  React.useEffect(() => {
    // Simulate fetching events
    const timer = setTimeout(() => {
        setEvents(generateDummyEvents());
        setIsLoading(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  const totalPages = Math.ceil(events.length / ITEMS_PER_PAGE);
  const paginatedEvents = events.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  const handleAddEvent = () => {
    setSelectedEvent(null);
    setIsFormOpen(true);
  };

  const handleEditEvent = (event: Event) => {
    setSelectedEvent(event);
    setIsFormOpen(true);
  };
  
  const handleDeleteEvent = (event: Event) => {
    setSelectedEvent(event);
    setIsDeleteAlertOpen(true);
  };

  const onEventFormSave = (data: EventFormValues) => {
    if (selectedEvent) {
        // Update event
        setEvents(events.map(e => e.id === selectedEvent.id ? { ...selectedEvent, ...data } : e));
        toast({ title: "Event updated successfully!"});
    } else {
        // Add new event
        const newEvent: Event = {
            id: `event_new_${Date.now()}`,
            ...data,
            image: data.image || `https://picsum.photos/seed/new${Date.now()}/150/100`,
        };
        setEvents([newEvent, ...events]);
        toast({ title: "Event created successfully!"});
    }
    setIsFormOpen(false);
    setSelectedEvent(null);
  }

  const onEventDelete = () => {
    if (selectedEvent) {
        setEvents(events.filter(e => e.id !== selectedEvent.id));
        toast({ title: "Event deleted successfully!", variant: 'destructive'});
    }
    setIsDeleteAlertOpen(false);
    setSelectedEvent(null);
  }

  const renderSkeletons = () => {
    return Array.from({ length: 5 }).map((_, i) => (
        <TableRow key={`skeleton-event-${i}`}>
            <TableCell><Skeleton className="h-5 w-48" /></TableCell>
            <TableCell><Skeleton className="h-5 w-32" /></TableCell>
            <TableCell><Skeleton className="h-5 w-24" /></TableCell>
            <TableCell><Skeleton className="h-5 w-20" /></TableCell>
            <TableCell><Skeleton className="h-6 w-24 rounded-full" /></TableCell>
            <TableCell><Skeleton className="h-8 w-8" /></TableCell>
        </TableRow>
    ));
  }

  return (
    <>
      <EventFormDialog 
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
                      <h1 className="text-3xl font-bold tracking-tight">Schedule</h1>
                      <p className="text-lg text-muted-foreground">Manage all scheduled events.</p>
                  </div>
                  <Button onClick={handleAddEvent}>
                      <PlusCircle className="mr-2 h-5 w-5" />
                      New Event
                  </Button>
              </div>
              <Card>
                <CardHeader>
                    <h2 className="text-xl font-semibold">Events List</h2>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Event Title</TableHead>
                                <TableHead>Date & Time</TableHead>
                                <TableHead>Instructor</TableHead>
                                <TableHead>Location</TableHead>
                                <TableHead>Status</TableHead>
                                <TableHead>
                                    <span className="sr-only">Actions</span>
                                </TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {isLoading ? renderSkeletons() : paginatedEvents.map((event) => (
                            <TableRow key={event.id}>
                                <TableCell className="font-medium">{event.title}</TableCell>
                                <TableCell>{format(new Date(event.date), 'PPP')} at {event.time}</TableCell>
                                <TableCell>{event.instructor}</TableCell>
                                <TableCell>{event.location}</TableCell>
                                <TableCell>
                                    <Badge
                                      variant={event.status === 'Upcoming' ? 'default' : event.status === 'Cancelled' ? 'destructive' : 'secondary'}
                                    >
                                      {event.status}
                                    </Badge>
                                </TableCell>
                                <TableCell>
                                    <DropdownMenu>
                                        <DropdownMenuTrigger asChild>
                                            <Button aria-haspopup="true" size="icon" variant="ghost">
                                                <MoreHorizontal className="h-4 w-4" />
                                                <span className="sr-only">Toggle menu</span>
                                            </Button>
                                        </DropdownMenuTrigger>
                                        <DropdownMenuContent align="end">
                                            <DropdownMenuLabel>Actions</DropdownMenuLabel>
                                            <DropdownMenuItem onSelect={() => handleEditEvent(event)}>Edit</DropdownMenuItem>
                                            <DropdownMenuSeparator />
                                            <DropdownMenuItem className="text-destructive" onSelect={() => handleDeleteEvent(event)}>
                                                Delete
                                            </DropdownMenuItem>
                                        </DropdownMenuContent>
                                    </DropdownMenu>
                                </TableCell>
                            </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </CardContent>
                 {totalPages > 1 && (
                    <CardFooter>
                        <Pagination>
                            <PaginationContent>
                                <PaginationItem>
                                    <PaginationPrevious
                                    href="#"
                                    onClick={(e) => {
                                        e.preventDefault();
                                        setCurrentPage((prev) => Math.max(prev - 1, 1));
                                    }}
                                    aria-disabled={currentPage === 1}
                                    />
                                </PaginationItem>
                                {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
                                    <PaginationItem key={page}>
                                        <PaginationLink 
                                        href="#"
                                        isActive={currentPage === page}
                                        onClick={(e) => {
                                            e.preventDefault();
                                            setCurrentPage(page)
                                        }}
                                        >
                                        {page}
                                        </PaginationLink>
                                    </PaginationItem>
                                ))}
                                <PaginationItem>
                                    <PaginationNext
                                    href="#"
                                    onClick={(e) => {
                                        e.preventDefault();
                                        setCurrentPage((prev) => Math.min(prev + 1, totalPages));
                                    }}
                                    aria-disabled={currentPage === totalPages}
                                    />
                                </PaginationItem>
                            </PaginationContent>
                        </Pagination>
                    </CardFooter>
                 )}
              </Card>
          </div>
        </main>
      </div>
    </>
  );
}
