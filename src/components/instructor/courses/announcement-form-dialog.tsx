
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
import { Textarea } from '@/components/ui/textarea';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useToast } from '@/hooks/use-toast';
import { formatDistanceToNow } from 'date-fns';
import type { Announcement } from '@/app/student/message/page';

const announcementSchema = z.object({
  title: z.string().min(1, 'Title is required'),
  content: z.string().min(10, 'Content must be at least 10 characters'),
});

type AnnouncementFormValues = z.infer<typeof announcementSchema>;

interface AnnouncementFormDialogProps {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
  course: { id: string; title: string } | null;
}

export function AnnouncementFormDialog({ isOpen, onOpenChange, course }: AnnouncementFormDialogProps) {
  const { toast } = useToast();
  const { register, handleSubmit, reset, formState: { errors } } = useForm<AnnouncementFormValues>({
    resolver: zodResolver(announcementSchema),
  });

  React.useEffect(() => {
    if (!isOpen) {
      reset();
    }
  }, [isOpen, reset]);
  
  const onSend = (data: AnnouncementFormValues) => {
    // In a real app, this would send the announcement to a backend service.
    // For this prototype, we'll simulate it by storing it in localStorage
    // so the student message page can pick it up.
    
    const newAnnouncement: Announcement = {
      id: `anno_${course?.id}_${Date.now()}`,
      title: `[${course?.title}] ${data.title}`,
      content: data.content,
      time: formatDistanceToNow(new Date(), { addSuffix: true }),
    };

    try {
        const existingAnnouncements = JSON.parse(localStorage.getItem('announcements') || '[]');
        existingAnnouncements.push(newAnnouncement);
        localStorage.setItem('announcements', JSON.stringify(existingAnnouncements));
        
        toast({
          title: 'Announcement Sent!',
          description: `Your announcement has been sent to all students in "${course?.title}".`,
        });

        onOpenChange(false);
    } catch(e) {
        console.error("Failed to save announcement to localStorage", e);
        toast({
            title: 'Error',
            description: 'Could not send the announcement.',
            variant: 'destructive'
        })
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[520px]">
        <form onSubmit={handleSubmit(onSend)}>
          <DialogHeader>
            <DialogTitle>Send Announcement to &quot;{course?.title}&quot;</DialogTitle>
            <DialogDescription>
              This message will be sent to all students enrolled in this course.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="title">Subject</Label>
              <Input
                id="title"
                {...register('title')}
                placeholder="e.g., Exam Schedule Update"
              />
              {errors.title && <p className="text-sm text-destructive">{errors.title.message}</p>}
            </div>
            <div className="space-y-2">
              <Label htmlFor="content">Message</Label>
              <Textarea
                id="content"
                {...register('content')}
                placeholder="Type your announcement here..."
                className="min-h-32"
              />
              {errors.content && <p className="text-sm text-destructive">{errors.content.message}</p>}
            </div>
          </div>
          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button type="submit">Send to Students</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
