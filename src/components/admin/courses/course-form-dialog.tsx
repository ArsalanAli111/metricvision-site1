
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

const courseSchema = z.object({
  title: z.string().min(1, { message: 'Title is required' }),
  description: z.string().min(1, { message: 'Description is required' }),
  price: z.string().regex(/^\d+(\.\d{1,2})?$/, { message: 'Price must be a valid number' }),
  duration: z.string().min(1, { message: 'Duration is required' }),
  status: z.enum(['Active', 'Inactive']),
  image: z.string().optional(),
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
        image: string;
        instructor: string;
    } | null;
}

export function CourseFormDialog({ isOpen, onOpenChange, onSave, course }: CourseFormDialogProps) {
    const { register, handleSubmit, control, reset, setValue, watch } = useForm<CourseFormValues>({
        resolver: zodResolver(courseSchema),
    });
    
    const [imagePreview, setImagePreview] = useState<string | null>(null);
    const watchedImage = watch('image');

    useEffect(() => {
        if (isOpen) {
            if(course) {
                reset({
                    title: course.title,
                    description: course.description,
                    price: course.price,
                    duration: course.duration,
                    status: course.status as 'Active' | 'Inactive',
                    image: course.image
                });
                setImagePreview(course.image);
            } else {
                reset({
                    title: '',
                    description: '',
                    price: '',
                    duration: '',
                    status: 'Active',
                    image: ''
                });
                setImagePreview(null);
            }
        }
    }, [course, reset, isOpen]);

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

    const dialogTitle = course ? 'Edit Course' : 'Add New Course';
    const dialogDescription = course ? 'Update the details for this course.' : 'Enter the details for the new course.';

    return (
        <Dialog open={isOpen} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-[520px]">
                <form onSubmit={handleSubmit(onSave)}>
                    <DialogHeader>
                        <DialogTitle>{dialogTitle}</DialogTitle>
                        <DialogDescription>{dialogDescription}</DialogDescription>
                    </DialogHeader>
                    <div className="grid gap-4 py-4">
                        <div className="space-y-2">
                            <Label htmlFor="image">Course Image</Label>
                            {imagePreview && <Image src={imagePreview} alt="Course preview" width={150} height={100} className="rounded-md object-cover" />}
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
                                <Label htmlFor="price">Price ($)</Label>
                                <Input id="price" {...register('price')} />
                            </div>
                             <div className="space-y-2">
                                <Label htmlFor="duration">Duration</Label>
                                <Input id="duration" {...register('duration')} placeholder="e.g., 8 Weeks" />
                            </div>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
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
                             <div className="space-y-2">
                                <Label htmlFor="instructor">Instructor</Label>
                                 <Select defaultValue={course?.instructor || 'Instructor 1'}>
                                  <SelectTrigger>
                                    <SelectValue placeholder="Select instructor" />
                                  </SelectTrigger>
                                  <SelectContent>
                                    <SelectItem value="Instructor 1">Instructor 1</SelectItem>
                                    <SelectItem value="Instructor 2">Instructor 2</SelectItem>
                                    <SelectItem value="Instructor 3">Instructor 3</SelectItem>
                                    <SelectItem value="Instructor 4">Instructor 4</SelectItem>
                                    <SelectItem value="Instructor 5">Instructor 5</SelectItem>
                                  </SelectContent>
                                </Select>
                            </div>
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

