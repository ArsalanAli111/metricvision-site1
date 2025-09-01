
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
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Progress } from '@/components/ui/progress';
import { Skeleton } from '@/components/ui/skeleton';
import { ScrollArea } from '@/components/ui/scroll-area';

interface Student {
  id: string;
  name: string;
  email: string;
  avatar: string;
  progress: number;
}

// In a real app, this would be fetched from the database based on course ID.
const dummyStudents: { [courseId: string]: Student[] } = {
  'course_1': Array.from({ length: 15 }, (_, i) => ({
    id: `student_${i}`,
    name: `Student ${i + 1}`,
    email: `student${i + 1}@example.com`,
    avatar: `https://i.pravatar.cc/150?u=student${i + 1}`,
    progress: Math.floor(Math.random() * 101),
  })),
  'course_6': Array.from({ length: 8 }, (_, i) => ({
    id: `student_c6_${i}`,
    name: `Learner ${i + 1}`,
    email: `learner${i + 1}@example.com`,
    avatar: `https://i.pravatar.cc/150?u=learner${i + 1}`,
    progress: Math.floor(Math.random() * 101),
  })),
};

interface StudentRosterDialogProps {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
  course: { id: string; title: string } | null;
}

export function StudentRosterDialog({ isOpen, onOpenChange, course }: StudentRosterDialogProps) {
  const [students, setStudents] = React.useState<Student[]>([]);
  const [isLoading, setIsLoading] = React.useState(true);

  React.useEffect(() => {
    if (isOpen && course) {
      setIsLoading(true);
      // Simulate API call to fetch students for the course
      setTimeout(() => {
        setStudents(dummyStudents[course.id] || []);
        setIsLoading(false);
      }, 1000);
    }
  }, [isOpen, course]);

  const renderSkeletons = () => {
    return Array.from({ length: 5 }).map((_, i) => (
      <TableRow key={`skeleton-student-${i}`}>
        <TableCell>
          <div className="flex items-center gap-3">
            <Skeleton className="h-10 w-10 rounded-full" />
            <div className="space-y-1">
              <Skeleton className="h-4 w-24" />
              <Skeleton className="h-3 w-32" />
            </div>
          </div>
        </TableCell>
        <TableCell>
          <div className="flex items-center gap-2">
            <Skeleton className="h-2 w-24" />
            <Skeleton className="h-4 w-8" />
          </div>
        </TableCell>
      </TableRow>
    ));
  };

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>Student Roster: &quot;{course?.title}&quot;</DialogTitle>
          <DialogDescription>
            View all students enrolled in this course and their progress.
          </DialogDescription>
        </DialogHeader>
        <ScrollArea className="max-h-[60vh] pr-4">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Student</TableHead>
                <TableHead>Progress</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {isLoading ? renderSkeletons() : (
                students.map((student) => (
                  <TableRow key={student.id}>
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <Avatar>
                          <AvatarImage src={student.avatar} alt={student.name} />
                          <AvatarFallback>{student.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="font-medium">{student.name}</p>
                          <p className="text-sm text-muted-foreground">{student.email}</p>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Progress value={student.progress} className="h-2 w-24" />
                        <span className="text-sm font-semibold">{student.progress}%</span>
                      </div>
                    </TableCell>
                  </TableRow>
                ))
              )}
               {!isLoading && students.length === 0 && (
                  <TableRow>
                    <TableCell colSpan={2} className="text-center text-muted-foreground">
                      No students are enrolled in this course yet.
                    </TableCell>
                  </TableRow>
                )}
            </TableBody>
          </Table>
        </ScrollArea>
        <DialogFooter>
          <Button type="button" variant="secondary" onClick={() => onOpenChange(false)}>
            Close
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

