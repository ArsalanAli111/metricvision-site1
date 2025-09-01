
import {
  Card,
  CardContent,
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
} from '@/components/ui/dropdown-menu';
import Image from 'next/image';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { MoreHorizontal, PlusCircle, Upload, Search } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Checkbox } from '@/components/ui/checkbox';

const courses = [
  {
    title: 'Advanced Spanish: Conversation Practice',
    instructor: 'Maria Garcia',
    enrollments: 128,
    status: 'Published',
    created: '2023-08-15',
    image: 'https://picsum.photos/seed/course1/600/400',
    imageHint: 'spain architecture',
  },
  {
    title: 'Beginner French: Fundamentals',
    instructor: 'Jean Dupont',
    enrollments: 256,
    status: 'Published',
    created: '2023-09-01',
    image: 'https://picsum.photos/seed/course2/600/400',
    imageHint: 'paris eiffel tower',
  },
  {
    title: 'Intermediate German: Grammar and Vocabulary',
    instructor: 'Klaus Mueller',
    enrollments: 95,
    status: 'Draft',
    created: '2024-01-20',
    image: 'https://picsum.photos/seed/course3/600/400',
    imageHint: 'germany castle',
  },
  {
    title: 'Italian for Travelers',
    instructor: 'Giulia Rossi',
    enrollments: 312,
    status: 'Published',
    created: '2023-07-10',
    image: 'https://picsum.photos/seed/course4/600/400',
    imageHint: 'italy coast',
  },
];

export default function AdminCoursesPage() {
  return (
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
              <div className="relative">
                 <Input placeholder="Search courses..." className="w-full sm:w-64 pl-10" />
                 <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
              </div>
              <div className='flex gap-2 flex-wrap'>
                <Button variant="outline">
                  <Upload className="mr-2 h-5 w-5" />
                  Export
                </Button>
                <Button>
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
                  <TableHead>Course</TableHead>
                  <TableHead>Instructor</TableHead>
                  <TableHead>Enrollments</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Created</TableHead>
                  <TableHead>
                    <span className="sr-only">Actions</span>
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {courses.map((course) => (
                  <TableRow key={course.title}>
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
                    <TableCell>{course.instructor}</TableCell>
                    <TableCell>{course.enrollments}</TableCell>
                    <TableCell>
                      <Badge
                        variant={course.status === 'Published' ? 'default' : 'secondary'}
                      >
                        {course.status}
                      </Badge>
                    </TableCell>
                    <TableCell>{course.created}</TableCell>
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
                          <DropdownMenuItem>Edit</DropdownMenuItem>
                          <DropdownMenuItem>View Enrollments</DropdownMenuItem>
                          <DropdownMenuItem className="text-destructive">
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
        </Card>
        </div>
      </main>
    </div>
  );
}
