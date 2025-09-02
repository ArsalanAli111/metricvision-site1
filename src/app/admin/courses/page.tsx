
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
import { MoreHorizontal, PlusCircle, Upload, Search } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Checkbox } from '@/components/ui/checkbox';
import { useToast } from '@/hooks/use-toast';
import * as XLSX from 'xlsx';
import { format } from 'date-fns';
import { CourseFormDialog, CourseFormValues } from '@/components/admin/courses/course-form-dialog';
import { DeleteCourseDialog } from '@/components/admin/courses/delete-course-dialog';
import Image from 'next/image';
import { Skeleton } from '@/components/ui/skeleton';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Pagination, PaginationContent, PaginationItem, PaginationLink, PaginationNext, PaginationPrevious } from '@/components/ui/pagination';

const generateDummyCourses = () => {
    return Array.from({ length: 20 }, (_, i) => ({
        id: `course_${i + 1}`,
        title: `Language Course ${i + 1}`,
        description: `This is a comprehensive course for level ${i % 3 === 0 ? 'Beginner' : i % 3 === 1 ? 'Intermediate' : 'Advanced'}.`,
        price: (Math.floor(Math.random() * 4000) + 1000).toString(),
        duration: `${Math.floor(Math.random() * 10) + 2} Weeks`,
        status: Math.random() > 0.3 ? 'Active' : 'Inactive',
        createdAt: `2023-10-${String(i + 1).padStart(2, '0')}`,
        image: `https://picsum.photos/seed/course${i+1}/150/100`,
        students: Math.floor(Math.random() * 150) + 20,
        instructor: `Instructor ${i % 5 + 1}`
    }));
};

type Course = ReturnType<typeof generateDummyCourses>[0];
const ITEMS_PER_PAGE = 10;

export default function AdminCoursesPage() {
  const [courses, setCourses] = React.useState<Course[]>([]);
  const [filteredCourses, setFilteredCourses] = React.useState<Course[]>([]);
  const [isLoading, setIsLoading] = React.useState(true);
  const [selectedCourse, setSelectedCourse] = React.useState<Course | null>(null);
  const [isFormOpen, setIsFormOpen] = React.useState(false);
  const [isDeleteAlertOpen, setIsDeleteAlertOpen] = React.useState(false);
  const { toast } = useToast();
  const [currentPage, setCurrentPage] = React.useState(1);
  const [searchQuery, setSearchQuery] = React.useState('');

  React.useEffect(() => {
    // Simulate fetching courses
    const timer = setTimeout(() => {
        const dummyCourses = generateDummyCourses();
        setCourses(dummyCourses);
        setFilteredCourses(dummyCourses);
        setIsLoading(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  React.useEffect(() => {
    const lowercasedQuery = searchQuery.toLowerCase();
    const filtered = courses.filter(course =>
      course.title.toLowerCase().includes(lowercasedQuery)
    );
    setFilteredCourses(filtered);
    setCurrentPage(1); // Reset to first page on new search
  }, [searchQuery, courses]);

  const totalPages = Math.ceil(filteredCourses.length / ITEMS_PER_PAGE);
  const paginatedCourses = filteredCourses.slice(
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

  const onCourseFormSave = (data: CourseFormValues) => {
    if (selectedCourse) {
        // Update course
        setCourses(courses.map(c => c.id === selectedCourse.id ? { ...c, ...data, image: data.image || c.image } : c));
        toast({ title: "Course updated successfully!"});
    } else {
        // Add new course
        const newCourse: Course = {
            id: `course_new_${Date.now()}`,
            ...data,
            createdAt: new Date().toLocaleDateString(),
            image: data.image || `https://picsum.photos/seed/new${Date.now()}/150/100`,
            students: 0,
            instructor: "Admin"
        };
        setCourses([newCourse, ...courses]);
        toast({ title: "Course created successfully!"});
    }
    setIsFormOpen(false);
    setSelectedCourse(null);
  }

  const onCourseDelete = () => {
    if (selectedCourse) {
        setCourses(courses.filter(u => u.id !== selectedCourse.id));
        toast({ title: "Course deleted successfully!", variant: 'destructive'});
    }
    setIsDeleteAlertOpen(false);
    setSelectedCourse(null);
  }

  const handleExport = () => {
    if (filteredCourses.length === 0) {
      toast({
        title: "No courses to export",
        description: "There are no courses available to export.",
        variant: "destructive"
      });
      return;
    }

    const dataToExport = filteredCourses.map(course => ({
      ID: course.id,
      'Image URL': course.image,
      Title: course.title,
      Description: course.description,
      Price: course.price,
      Duration: course.duration,
      Status: course.status,
      'Created Date': course.createdAt,
      'Enrolled Students': course.students,
      'Instructor': course.instructor
    }));

    const worksheet = XLSX.utils.json_to_sheet(dataToExport);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, 'Courses');

    const fileName = `courses_export_${format(new Date(), 'yyyy-MM-dd')}.xlsx`;
    XLSX.writeFile(workbook, fileName);

    toast({
      title: "Export successful",
      description: "The course data is being downloaded."
    });
  }
  
    const renderSkeletons = () => {
        return Array.from({ length: 5 }).map((_, i) => (
            <TableRow key={`skeleton-course-${i}`}>
                <TableCell><Checkbox disabled /></TableCell>
                <TableCell><Skeleton className="h-[53px] w-[80px] rounded-md" /></TableCell>
                <TableCell><Skeleton className="h-5 w-48" /></TableCell>
                <TableCell><Skeleton className="h-5 w-16" /></TableCell>
                <TableCell><Skeleton className="h-5 w-20" /></TableCell>
                <TableCell><Skeleton className="h-5 w-16" /></TableCell>
                <TableCell><Skeleton className="h-6 w-16 rounded-full" /></TableCell>
                <TableCell><Skeleton className="h-5 w-24" /></TableCell>
                <TableCell><Skeleton className="h-8 w-8" /></TableCell>
            </TableRow>
        ));
    }


  return (
    <>
      <CourseFormDialog 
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
      <div className="flex-1 bg-muted/40">
        <main className="flex-1 p-4 sm:px-6 md:p-8">
          <div className="mx-auto w-full max-w-screen-xl">
            <div className="mb-8">
              <h1 className="text-3xl font-bold tracking-tight">Courses</h1>
              <p className="text-lg text-muted-foreground">Manage all available courses.</p>
            </div>
            <Card>
              <CardHeader>
                <div className="flex flex-col gap-4 sm:flex-row sm:justify-between sm:items-center">
                  <div className="flex gap-4">
                    <div className="relative">
                      <Input
                        placeholder="Search courses..."
                        className="w-full sm:w-64 pl-10"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                      />
                      <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
                    </div>
                     <Select>
                      <SelectTrigger className="w-[180px]">
                        <SelectValue placeholder="Filter by status" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Statuses</SelectItem>
                        <SelectItem value="active">Active</SelectItem>
                        <SelectItem value="inactive">Inactive</SelectItem>
                      </SelectContent>
                    </Select>
                     <Select>
                      <SelectTrigger className="w-[180px]">
                        <SelectValue placeholder="Filter by instructor" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Instructors</SelectItem>
                        <SelectItem value="instructor1">Instructor 1</SelectItem>
                        <SelectItem value="instructor2">Instructor 2</SelectItem>
                        <SelectItem value="instructor3">Instructor 3</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className='flex gap-2 flex-wrap'>
                    <Button variant="outline" onClick={handleExport}>
                      <Upload className="mr-2 h-5 w-5" />
                      Export
                    </Button>
                    <Button onClick={handleAddCourse}>
                      <PlusCircle className="mr-2 h-5 w-5" />
                      Add Course
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="w-[40px]">
                        <Checkbox />
                      </TableHead>
                      <TableHead>Image</TableHead>
                      <TableHead>Title</TableHead>
                      <TableHead>Price</TableHead>
                      <TableHead>Students</TableHead>
                      <TableHead>Instructor</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Created</TableHead>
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
                          <Image src={course.image} alt={course.title} width={80} height={53} className="rounded-md object-cover" />
                        </TableCell>
                        <TableCell>
                          <p className="font-medium">{course.title}</p>
                        </TableCell>
                        <TableCell>${course.price}</TableCell>
                        <TableCell>{course.students}</TableCell>
                        <TableCell>{course.instructor}</TableCell>
                        <TableCell>
                          <Badge
                            variant={course.status === 'Active' ? 'default' : 'secondary'}
                          >
                            {course.status}
                          </Badge>
                        </TableCell>
                        <TableCell>{course.createdAt}</TableCell>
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
                              <DropdownMenuItem onSelect={() => handleEditCourse(course)}>Edit</DropdownMenuItem>
                              <DropdownMenuSeparator />
                              <DropdownMenuItem className="text-destructive" onSelect={() => handleDeleteCourse(course)}>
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
