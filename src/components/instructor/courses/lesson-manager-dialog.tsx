
'use client';

import * as React from 'react';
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
import { useForm, useFieldArray, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useToast } from '@/hooks/use-toast';
import { Trash2, GripVertical, PlusCircle } from 'lucide-react';
import { ScrollArea } from '@/components/ui/scroll-area';

const lessonSchema = z.object({
  title: z.string().min(1, 'Title is required'),
  videoUrl: z.string().url('Must be a valid URL'),
});

const formSchema = z.object({
  lessons: z.array(lessonSchema),
});

type LessonFormValues = z.infer<typeof formSchema>;

interface LessonManagerDialogProps {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
  course: { id: string; title: string } | null;
}

// Dummy data for lessons, associated with a course ID
const dummyLessons: { [courseId: string]: z.infer<typeof lessonSchema>[] } = {
  'course_1': [
    { title: 'Lesson 1: Greetings', videoUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ' },
    { title: 'Lesson 2: Basic Phrases', videoUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ' },
    { title: 'Lesson 3: Numbers and Alphabet', videoUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ' },
  ],
  'course_6': [
    { title: 'Introduction to Spanish Culture', videoUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ' },
  ],
};


export function LessonManagerDialog({ isOpen, onOpenChange, course }: LessonManagerDialogProps) {
  const { toast } = useToast();
  const { control, register, handleSubmit, reset } = useForm<LessonFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      lessons: [],
    },
  });

  const { fields, append, remove, move } = useFieldArray({
    control,
    name: 'lessons',
  });

  React.useEffect(() => {
    if (course) {
      // In a real app, you would fetch lessons for the course ID here.
      // For now, we use dummy data.
      const initialLessons = dummyLessons[course.id] || [];
      reset({ lessons: initialLessons });
    } else {
      reset({ lessons: [] });
    }
  }, [course, reset]);

  const onSave = (data: LessonFormValues) => {
    // In a real app, you would send this data to your backend to save.
    console.log('Saving lessons for course:', course?.id, data);
    toast({
      title: 'Lessons Updated',
      description: `Successfully saved ${data.lessons.length} lessons for "${course?.title}".`,
    });
    onOpenChange(false);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>Manage Lessons for &quot;{course?.title}&quot;</DialogTitle>
          <DialogDescription>
            Add, edit, and reorder the video lessons for this course.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit(onSave)}>
            <ScrollArea className="max-h-[60vh] p-1">
                <div className="grid gap-6 pr-4">
                    {fields.map((field, index) => (
                    <div key={field.id} className="flex items-start gap-4 rounded-lg border p-4">
                        <GripVertical className="h-5 w-5 text-muted-foreground mt-7 flex-shrink-0" />
                        <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="space-y-1.5">
                                <Label htmlFor={`lessons.${index}.title`}>Lesson Title</Label>
                                <Input
                                {...register(`lessons.${index}.title`)}
                                placeholder="e.g., Introduction to Verbs"
                                />
                            </div>
                            <div className="space-y-1.5">
                                <Label htmlFor={`lessons.${index}.videoUrl`}>Video URL</Label>
                                <Input
                                {...register(`lessons.${index}.videoUrl`)}
                                placeholder="https://youtube.com/watch?v=..."
                                />
                            </div>
                        </div>
                        <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        className="mt-6 flex-shrink-0 text-destructive hover:bg-destructive/10 hover:text-destructive"
                        onClick={() => remove(index)}
                        >
                        <Trash2 className="h-5 w-5" />
                        </Button>
                    </div>
                    ))}
                    <Button
                        type="button"
                        variant="outline"
                        onClick={() => append({ title: '', videoUrl: '' })}
                        className="mt-4 w-full"
                    >
                        <PlusCircle className="mr-2 h-4 w-4" />
                        Add Lesson
                    </Button>
                </div>
            </ScrollArea>
          <DialogFooter className="mt-6">
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button type="submit">Save Lessons</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

