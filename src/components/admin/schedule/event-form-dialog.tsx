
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
import { Textarea } from '@/components/ui/textarea';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useEffect, useState } from 'react';
import Image from 'next/image';

const eventSchema = z.object({
  title: z.string().min(1, { message: 'Title is required' }),
  description: z.string().min(1, { message: 'Description is required' }),
  date: z.string().min(1, { message: 'Date is required' }),
  time: z.string().min(1, { message: 'Time is required' }),
  location: z.string().min(1, { message: 'Location is required' }),
  instructor: z.string().min(1, { message: 'Instructor is required' }),
  maxParticipants: z.preprocess(
    (val) => Number(val),
    z.number().min(1, { message: 'Must be at least 1' })
  ),
  status: z.enum(['Upcoming', 'Completed', 'Cancelled']),
  image: z.string().optional(),
});

export type EventFormValues = z.infer<typeof eventSchema>;

interface EventFormDialogProps {
    isOpen: boolean;
    onOpenChange: (isOpen: boolean) => void;
    onSave: (data: EventFormValues) => void;
    event: {
        id: string;
        title: string;
        description: string;
        date: string;
        time: string;
        location: string;
        instructor: string;
        maxParticipants: number;
        status: 'Upcoming' | 'Completed' | 'Cancelled';
        image?: string;
    } | null;
}

export function EventFormDialog({ isOpen, onOpenChange, onSave, event }: EventFormDialogProps) {
    const { register, handleSubmit, control, reset, setValue, watch } = useForm<EventFormValues>({
        resolver: zodResolver(eventSchema),
        defaultValues: {
            status: 'Upcoming',
            maxParticipants: 20
        }
    });
    
    const [imagePreview, setImagePreview] = useState<string | null>(null);
    const watchedImage = watch('image');

    useEffect(() => {
        if (isOpen) {
            if(event) {
                reset({ ...event, status: event.status as 'Upcoming' | 'Completed' | 'Cancelled' });
                setImagePreview(event.image || null);
            } else {
                reset({
                    title: '',
                    description: '',
                    date: '',
                    time: '',
                    location: '',
                    instructor: '',
                    maxParticipants: 20,
                    status: 'Upcoming',
                    image: ''
                });
                setImagePreview(null);
            }
        }
    }, [event, reset, isOpen]);

    useEffect(() => {
        if (watchedImage) {
             setImagePreview(watchedImage);
        }
    }, [watchedImage]);

    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                const result = reader.result as string;
                setValue('image', result);
                setImagePreview(result);
            };
            reader.readAsDataURL(file);
        }
    };

    const dialogTitle = event ? 'Edit Event' : 'Add New Event';
    const dialogDescription = event ? 'Update the details for this event.' : 'Enter the details for the new event.';

    return (
        <Dialog open={isOpen} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-[520px]">
                <form onSubmit={handleSubmit(onSave)}>
                    <DialogHeader>
                        <DialogTitle>{dialogTitle}</DialogTitle>
                        <DialogDescription>{dialogDescription}</DialogDescription>
                    </DialogHeader>
                    <div className="grid max-h-[70vh] gap-4 overflow-y-auto py-4 pr-6">
                        <div className="space-y-2">
                            <Label htmlFor="image">Event Image</Label>
                            {imagePreview && <Image src={imagePreview} alt="Event preview" width={150} height={100} className="rounded-md object-cover" />}
                            <Input id="image" type="file" accept="image/*" onChange={handleImageChange} />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="title">Title</Label>
                            <Input id="title" {...register('title')} />
                        </div>
                         <div className="space-y-2">
                            <Label htmlFor="description">Description</Label>
                            <Textarea id="description" {...register('description')} />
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
                            <Label htmlFor="location">Location / Venue</Label>
                            <Input id="location" {...register('location')} placeholder="e.g., Online or Room 101" />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                             <div className="space-y-2">
                                <Label htmlFor="instructor">Instructor / Host</Label>
                                <Input id="instructor" {...register('instructor')} />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="maxParticipants">Max Participants</Label>
                                <Input id="maxParticipants" type="number" {...register('maxParticipants')} />
                            </div>
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="status">Status</Label>
                            <Controller
                                name="status"
                                control={control}
                                render={({ field }) => (
                                    <Select onValueChange={field.onChange} value={field.value}>
                                        <SelectTrigger>
                                            <SelectValue placeholder="Select a status" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="Upcoming">Upcoming</SelectItem>
                                            <SelectItem value="Completed">Completed</SelectItem>
                                            <SelectItem value="Cancelled">Cancelled</SelectItem>
                                        </SelectContent>
                                    </Select>
                                )}
                            />
                        </div>
                    </div>
                    <DialogFooter className="pt-4">
                        <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>Cancel</Button>
                        <Button type="submit">Save changes</Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}
