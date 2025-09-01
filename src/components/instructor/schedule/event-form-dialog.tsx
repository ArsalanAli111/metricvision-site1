
'use client';

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useEffect } from 'react';
import { ScheduleItem } from '@/components/schedule/calendar-view';
import { format } from 'date-fns';

const eventSchema = z.object({
  title: z.string().min(1, { message: 'Title is required' }),
  date: z.string().min(1, { message: 'Date is required' }),
  time: z.string().min(1, { message: 'Time is required' }),
  level: z.string().min(1, { message: 'Level is required' }),
});

export type InstructorEventFormValues = z.infer<typeof eventSchema>;

interface InstructorEventFormDialogProps {
    isOpen: boolean;
    onOpenChange: (isOpen: boolean) => void;
    onSave: (data: InstructorEventFormValues) => void;
    event: ScheduleItem | null;
}

export function InstructorEventFormDialog({ isOpen, onOpenChange, onSave, event }: InstructorEventFormDialogProps) {
    const { register, handleSubmit, control, reset } = useForm<InstructorEventFormValues>({
        resolver: zodResolver(eventSchema),
        defaultValues: {
            level: 'Beginner',
        }
    });

    useEffect(() => {
        if (isOpen) {
            if(event) {
                // When editing, we need to reconstruct the date and time from the event object
                const [startTime] = event.time.split(' - ');
                const eventDate = new Date(); // This is tricky without the full date. Assuming current month.
                eventDate.setDate(parseInt(event.day));

                reset({
                    title: event.course,
                    date: format(eventDate, 'yyyy-MM-dd'),
                    time: startTime,
                    level: event.level,
                });
            } else {
                reset({
                    title: '',
                    date: '',
                    time: '',
                    level: 'Beginner',
                });
            }
        }
    }, [event, reset, isOpen]);

    const dialogTitle = event ? 'Edit Event' : 'Add New Event';
    const dialogDescription = event ? 'Update the details for this scheduled event.' : 'Enter the details for your new event or availability.';

    return (
        <Dialog open={isOpen} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-[480px]">
                <form onSubmit={handleSubmit(onSave)}>
                    <DialogHeader>
                        <DialogTitle>{dialogTitle}</DialogTitle>
                        <DialogDescription>{dialogDescription}</DialogDescription>
                    </DialogHeader>
                    <div className="grid gap-4 py-4">
                        <div className="space-y-2">
                            <Label htmlFor="title">Event Title</Label>
                            <Input id="title" {...register('title')} placeholder="e.g., Spanish B2 Practice" />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <Label htmlFor="date">Date</Label>
                                <Input id="date" type="date" {...register('date')} />
                            </div>
                             <div className="space-y-2">
                                <Label htmlFor="time">Time</Label>
                                <Input id="time" type="time" {...register('time')} />
                            </div>
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="level">Level</Label>
                            <Controller
                                name="level"
                                control={control}
                                render={({ field }) => (
                                    <Select onValueChange={field.onChange} value={field.value}>
                                        <SelectTrigger>
                                            <SelectValue placeholder="Select a level" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="Beginner">Beginner</SelectItem>
                                            <SelectItem value="Intermediate">Intermediate</SelectItem>
                                            <SelectItem value="Advanced">Advanced</SelectItem>
                                            <SelectItem value="All Levels">All Levels</SelectItem>
                                        </SelectContent>
                                    </Select>
                                )}
                            />
                        </div>
                    </div>
                    <DialogFooter>
                        <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>Cancel</Button>
                        <Button type="submit">Save changes</Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}
