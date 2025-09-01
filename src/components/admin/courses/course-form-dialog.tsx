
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
import { useEffect } from 'react';

const courseSchema = z.object({
  title: z.string().min(1, { message: 'Title is required' }),
  description: z.string().min(1, { message: 'Description is required' }),
  price: z.string().regex(/^\d+$/, { message: 'Price must be a number' }),
  duration: z.string().min(1, { message: 'Duration is required' }),
  status: z.enum(['Active', 'Inactive']),
});

export type CourseFormValues = z.infer<typeof courseSchema>;

interface CourseFormDialogProps {
    isOpen: boolean;
    onOpenChange: (isOpen: boolean) => void;
    onSave: (data: CourseFormValues) => void;
    course: {
        id: string;
        title: string;
        description: string;
        price: string;
        duration: string;
        status: string;
    } | null;
}

export function CourseFormDialog({ isOpen, onOpenChange, onSave, course }: CourseFormDialogProps) {
    const { register, handleSubmit, control, reset, formState: { errors } } = useForm<CourseFormValues>({
        resolver: zodResolver(courseSchema),
    });
    
    useEffect(() => {
        if (isOpen) {
            if(course) {
                reset({
                    title: course.title,
                    description: course.description,
                    price: course.price,
                    duration: course.duration,
                    status: course.status as 'Active' | 'Inactive',
                });
            } else {
                reset({
                    title: '',
                    description: '',
                    price: '',
                    duration: '',
                    status: 'Active',
                })
            }
        }
    }, [course, reset, isOpen]);

    const dialogTitle = course ? 'Edit Course' : 'Add New Course';
    const dialogDescription = course ? 'Update the details for this course.' : 'Enter the details for the new course.';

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
                            <Label htmlFor="title">Title</Label>
                            <Input id="title" {...register('title')} />
                            {errors.title && <p className="text-destructive text-sm mt-1">{errors.title.message}</p>}
                        </div>
                         <div className="space-y-2">
                            <Label htmlFor="description">Description</Label>
                            <Textarea id="description" {...register('description')} />
                            {errors.description && <p className="text-destructive text-sm mt-1">{errors.description.message}</p>}
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <Label htmlFor="price">Price ($)</Label>
                                <Input id="price" {...register('price')} />
                                {errors.price && <p className="text-destructive text-sm mt-1">{errors.price.message}</p>}
                            </div>
                             <div className="space-y-2">
                                <Label htmlFor="duration">Duration</Label>
                                <Input id="duration" {...register('duration')} placeholder="e.g., 8 Weeks" />
                                {errors.duration && <p className="text-destructive text-sm mt-1">{errors.duration.message}</p>}
                            </div>
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="status">Status</Label>
                            <Controller
                                name="status"
                                control={control}
                                render={({ field }) => (
                                    <Select onValueChange={field.onChange} value={field.value} defaultValue={field.value}>
                                        <SelectTrigger>
                                            <SelectValue placeholder="Select a status" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="Active">Active</SelectItem>
                                            <SelectItem value="Inactive">Inactive</SelectItem>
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
