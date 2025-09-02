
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
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from '@/components/ui/dropdown-menu';
import Image from 'next/image';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { MoreHorizontal, PlusCircle, Search } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Checkbox } from '@/components/ui/checkbox';
import { Progress } from '@/components/ui/progress';
import { Skeleton } from '@/components/ui/skeleton';
import { useToast } from '@/hooks/use-toast';
import { InstructorCourseFormDialog, InstructorCourseFormValues } from '@/components/instructor/courses/course-form-dialog';
import { DeleteCourseDialog } from '@/components/instructor/courses/delete-course-dialog';
import { LessonManagerDialog } from '@/components/instructor/courses/lesson-manager-dialog';
import { StudentRosterDialog } from '@/components/instructor/courses/student-roster-dialog';
import { Pagination, PaginationContent, PaginationItem, PaginationLink, PaginationNext, PaginationPrevious } from '@/components/ui/pagination';
import { AnnouncementFormDialog } from '@/components/instructor/courses/announcement-form-dialog';


const generateDummyCourses = (instructorId: string) => {
    const allCourses = Array.from({ length: 20 }, (_, i) => {
        const instructors = [
            { id: 'inst_1', name: 'Maria Garcia' },
            { id: 'inst_2', name: 'Jean Dupont' },
            { id: 'inst_3', name: 'Klaus Mueller' },
            { id: 'inst_4', name: 'Giulia Rossi' },
            { id: 'inst_5', name: 'Yuki Tanaka' },
        ];
        const instructor = instructors[i % instructors.length];
        return {
            id: `course_${i + 1}`,
            title: `Language Course ${i + 1}`,
            instructorId: instructor.id,
            description: `A course teaching the fundamentals of Language ${i + 1}.`,
            students: Math.floor(Math.random() * 200) + 50,
            avgProgress: Math.floor(Math.random() * 100),
            status: Math.random() > 0.3 ? 'Published' : 'Draft',
            created: `2023-10-${String(i + 1).padStart(2, '0')}`,
            image: `https://picsum.photos/seed/course${i+1}/600/400`,
            imageHint: 'language education',
        };
    });
    return allCourses.filter(course => course.instructorId === instructorId);
}

type Course = ReturnType<typeof generateDummyCourses>[0];
const ITEMS_PER_PAGE = 10;

export default function InstructorCoursesPage() {
  const [courses, setCourses] = React.useState<Course[]>([]);
  const [isLoading, setIsLoading] = React.useState(true);
  const [selectedCourse, setSelectedCourse] = React.useState<Course | null>(null);
  
  const [isFormOpen, setIsFormOpen] = React.useState(false);
  const [isDeleteAlertOpen, setIsDeleteAlertOpen] = React.useState(false);
  const [isLessonManagerOpen, setIsLessonManagerOpen] = React.useState(false);
  const [isRosterOpen, setIsRosterOpen] = React.useState(false);
  const [isAnnouncementOpen, setIsAnnouncementOpen] = React.useState(false);
  const { toast } = useToast();
  const [currentPage, setCurrentPage] = React.useState(1);

  // In a real app, this would come from the logged-in user's context.
  const instructorId = 'inst_1'; // Sample instructor ID for 'Maria Garcia'

  React.useEffect(() => {
    // Simulate fetching courses for a specific instructor
    const timer = setTimeout(() => {
        setCourses(generateDummyCourses(instructorId));
        setIsLoading(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, [instructorId]);

  const totalPages = Math.ceil(courses.length / ITEMS_PER_PAGE);
  const paginatedCourses = courses.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  const handleAddCourse = () => {
    setSelectedCourse(null);
    setIsFormOpen(true);
  };

  const handleEditCourse = (course: Course) => {
    setSelectedCourse(course);
    setIsFormOpen(true);
  };
  
  const handleDeleteCourse = (course: Course) => {
    setSelectedCourse(course);
    setIsDeleteAlertOpen(true);
  };

  const handleManageLessons = (course: Course) => {
    setSelectedCourse(course);
    setIsLessonManagerOpen(true);
  };
  
  const handleViewRoster = (course: Course) => {
      setSelectedCourse(course);
      setIsRosterOpen(true);
  };

  const handleSendAnnouncement = (course: Course) => {
    setSelectedCourse(course);
    setIsAnnouncementOpen(true);
  };

  const onCourseFormSave = (data: InstructorCourseFormValues) => {
    if (selectedCourse) {
        // Update course
        setCourses(courses.map(c => c.id === selectedCourse.id ? { ...c, ...data, status: data.status as 'Published' | 'Draft' } : c));
        toast({ title: "Course updated successfully!"});
    } else {
        // Add new course
        const newCourse: Course = {
            id: `course_new_${Date.now()}`,
            ...data,
            instructorId: instructorId,
            status: data.status as 'Published' | 'Draft',
            students: 0,
            avgProgress: 0,
            created: new Date().toLocaleDateString(),
            image: `https://picsum.photos/seed/new${Date.now()}/150/100`,
            imageHint: 'education'
        };
        setCourses([newCourse, ...courses]);
        toast({ title: "Course created successfully!"});
    }
    setIsFormOpen(false);
    setSelectedCourse(null);
  }

  const onCourseDelete = () => {
    if (selectedCourse) {
        setCourses(courses.filter(c => c.id !== selectedCourse.id));
        toast({ title: "Course deleted successfully!", variant: 'destructive'});
    }
    setIsDeleteAlertOpen(false);
    setSelectedCourse(null);
  }

   const renderSkeletons = () => {
        return Array.from({ length: 3 }).map((_, i) => (
            <TableRow key={`skeleton-course-${i}`}>
                <TableCell><Checkbox disabled /></TableCell>
                <TableCell>
                    <div className="flex items-center gap-3">
                        <Skeleton className="h-[42px] w-[64px] rounded-md" />
                        <Skeleton className="h-5 w-48" />
                    </div>
                </TableCell>
                <TableCell><Skeleton className="h-5 w-16" /></TableCell>
                <TableCell><Skeleton className="h-5 w-32" /></TableCell>
                <TableCell><Skeleton className="h-6 w-20 rounded-full" /></TableCell>
                <TableCell><Skeleton className="h-8 w-8" /></TableCell>
            </TableRow>
        ));
    }


  return (
    <>
      <InstructorCourseFormDialog
        isOpen={isFormOpen}
        onOpenChange={setIsFormOpen}
        onSave={onCourseFormSave}
        course={selectedCourse}
      />
       <DeleteCourseDialog
        isOpen={isDeleteAlertOpen}
        onOpenChange={setIsDeleteAlertOpen}
        onDelete={onCourseDelete}
        course={selectedCourse}
      />
      <LessonManagerDialog
        isOpen={isLessonManagerOpen}
        onOpenChange={setIsLessonManagerOpen}
        course={selectedCourse}
      />
      <StudentRosterDialog
        isOpen={isRosterOpen}
        onOpenChange={setIsRosterOpen}
        course={selectedCourse}
      />
      <AnnouncementFormDialog
        isOpen={isAnnouncementOpen}
        onOpenChange={setIsAnnouncementOpen}
        course={selectedCourse}
       />
      <div className="flex-1 bg-muted/40">
        <main className="p-4 sm:px-6 md:p-8">
          <div className="mx-auto w-full max-w-screen-xl">
            <div className="mb-8">
              <h1 className="text-3xl font-bold tracking-tight">My Courses</h1>
              <p className="text-lg text-muted-foreground">
                Manage your courses and track student progress.
              </p>
            </div>
            <Card>
              <CardHeader>
                <div className="flex flex-col gap-4 sm:flex-row sm:justify-between sm:items-center">
                  <div className="relative">
                    <Input
                      placeholder="Search courses..."
                      className="w-full sm:w-64 pl-10"
                    />
                    <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
                  </div>
                  <Button onClick={handleAddCourse}>
                    <PlusCircle className="mr-2 h-5 w-5" />
                    Create New Course
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="w-[40px]">
                        <Checkbox />
                      </TableHead>
                      <TableHead>Course</TableHead>
                      <TableHead>Students</TableHead>
                      <TableHead>Avg. Progress</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>
                        <span className="sr-only">Actions</span>
                      </TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {isLoading ? renderSkeletons() : paginatedCourses.map((course) => (
                      <TableRow key={course.id}>
                        <TableCell>
                          <Checkbox />
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-3">
                            <Image
                              src={course.image}
                              alt={course.title}
                              width={64}
                              height={42}
                              className="rounded-md object-cover"
                              data-ai-hint={course.imageHint}
                            />
                            <p className="font-medium">{course.title}</p>
                          </div>
                        </TableCell>
                        <TableCell>{course.students}</TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <Progress value={course.avgProgress} className="h-2 w-24" />
                            <span>{course.avgProgress}%</span>
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge
                            variant={
                              course.status === 'Published'
                                ? 'default'
                                : 'secondary'
                            }
                          >
                            {course.status}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button
                                aria-haspopup="true"
                                size="icon"
                                variant="ghost"
                              >
                                <MoreHorizontal className="h-4 w-4" />
                                <span className="sr-only">Toggle menu</span>
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                              <DropdownMenuLabel>Actions</DropdownMenuLabel>
                              <DropdownMenuItem onSelect={() => handleEditCourse(course)}>Edit Course Details</DropdownMenuItem>
                              <DropdownMenuItem onSelect={() => handleManageLessons(course)}>Manage Lessons</DropdownMenuItem>
                              <DropdownMenuItem onSelect={() => handleViewRoster(course)}>View Student Roster</DropdownMenuItem>
                              <DropdownMenuItem onSelect={() => handleSendAnnouncement(course)}>Send Announcement</DropdownMenuItem>
                               <DropdownMenuSeparator />
                              <DropdownMenuItem className="text-destructive" onSelect={() => handleDeleteCourse(course)}>
                                Delete Course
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
