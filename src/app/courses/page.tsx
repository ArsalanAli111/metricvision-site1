import { Header } from '@/components/layout/header';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import Image from 'next/image';
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from '@/components/ui/pagination';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { Search } from 'lucide-react';
import { Checkbox } from '@/components/ui/checkbox';

const courses = [
  {
    title: 'Advanced Spanish: Conversation Practice',
    instructor: 'Maria Garcia',
    avatar: 'https://picsum.photos/id/1027/100/100',
    progress: 75,
    image: 'https://picsum.photos/seed/course1/600/400',
    imageHint: 'spain architecture',
  },
  {
    title: 'Beginner French: Fundamentals',
    instructor: 'Jean Dupont',
    avatar: 'https://picsum.photos/id/1005/100/100',
    progress: 30,
    image: 'https://picsum.photos/seed/course2/600/400',
    imageHint: 'paris eiffel tower',
  },
  {
    title: 'Intermediate German: Grammar and Vocabulary',
    instructor: 'Klaus Mueller',
    avatar: 'https://picsum.photos/id/1011/100/100',
    progress: 50,
    image: 'https://picsum.photos/seed/course3/600/400',
    imageHint: 'germany castle',
  },
  {
    title: 'Italian for Travelers',
    instructor: 'Giulia Rossi',
    avatar: 'https://picsum.photos/id/1025/100/100',
    progress: 90,
    image: 'https://picsum.photos/seed/course4/600/400',
    imageHint: 'italy coast',
  },
    {
    title: 'Japanese N5: Introduction to Kanji',
    instructor: 'Yuki Tanaka',
    avatar: 'https://picsum.photos/id/1035/100/100',
    progress: 15,
    image: 'https://picsum.photos/seed/course5/600/400',
    imageHint: 'japan temple',
  },
    {
    title: 'Mandarin Chinese: Tones and Pinyin',
    instructor: 'Li Wei',
    avatar: 'https://picsum.photos/id/1045/100/100',
    progress: 45,
    image: 'https://picsum.photos/seed/course6/600/400',
    imageHint: 'china great wall',
  },
];

const filterLevels = [
  { id: 'beginner', label: 'Beginner' },
  { id: 'intermediate', label: 'Intermediate' },
  { id: 'advanced', label: 'Advanced' },
];

const filterCategories = [
    { id: 'grammar', label: 'Grammar' },
    { id: 'conversation', label: 'Conversation' },
    { id: 'vocabulary', label: 'Vocabulary' },
    { id: 'business', label: 'Business' },
]

export default function CoursesPage() {
  return (
    <div className="flex min-h-screen w-full flex-col bg-muted/40">
      <Header />
      <main className="flex-1 p-4 sm:px-6 md:gap-8 md:p-8">
        <div className="mx-auto w-full max-w-screen-xl">
          <div className="mb-8">
            <h1 className="text-3xl font-bold tracking-tight">My Courses</h1>
            <p className="text-lg text-muted-foreground">Continue your language learning journey.</p>
          </div>
          <div className="grid gap-8 md:grid-cols-[1fr_280px]">
            {/* Main Content */}
            <div className="grid gap-6">
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {courses.map((course) => (
                  <Card key={course.title} className="flex flex-col overflow-hidden rounded-2xl shadow-sm transition-all hover:shadow-lg">
                    <CardHeader className="relative h-48 w-full p-0">
                      <Image
                        src={course.image}
                        alt={course.title}
                        fill
                        className="object-cover"
                        data-ai-hint={course.imageHint}
                      />
                    </CardHeader>
                    <CardContent className="flex flex-1 flex-col p-4">
                      <h3 className="mb-2 text-lg font-bold">{course.title}</h3>
                      <div className="mb-4 flex items-center gap-2">
                        <Avatar className="h-8 w-8">
                          <Image src={course.avatar} alt={course.instructor} width={32} height={32} data-ai-hint="person" />
                          <AvatarFallback>{course.instructor.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <span className="text-sm text-muted-foreground">{course.instructor}</span>
                      </div>
                      <div className="mt-auto">
                        <div className="mb-2 flex justify-between text-sm">
                          <span className="font-medium">Progress</span>
                          <span className="font-bold">{course.progress}%</span>
                        </div>
                        <Progress value={course.progress} className="h-2" />
                      </div>
                    </CardContent>
                    <CardFooter className="p-4 pt-0">
                      <Button className="w-full">Continue</Button>
                    </CardFooter>
                  </Card>
                ))}
              </div>
              <Pagination>
                <PaginationContent>
                  <PaginationItem>
                    <PaginationPrevious href="#" />
                  </PaginationItem>
                  <PaginationItem>
                    <PaginationLink href="#">1</PaginationLink>
                  </PaginationItem>
                  <PaginationItem>
                    <PaginationLink href="#" isActive>
                      2
                    </PaginationLink>
                  </PaginationItem>
                  <PaginationItem>
                    <PaginationLink href="#">3</PaginationLink>
                  </PaginationItem>
                  <PaginationItem>
                    <PaginationEllipsis />
                  </PaginationItem>
                  <PaginationItem>
                    <PaginationNext href="#" />
                  </PaginationItem>
                </PaginationContent>
              </Pagination>
            </div>

            {/* Right Sidebar */}
            <div className="grid auto-rows-max items-start gap-6">
              <Card className="rounded-2xl shadow-sm">
                <CardHeader>
                  <CardTitle>Filters</CardTitle>
                  <CardDescription>Refine your course search</CardDescription>
                </CardHeader>
                <CardContent className="grid gap-6">
                  <div className="relative">
                    <Input placeholder="Search courses..." className="pl-10" />
                    <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
                  </div>
                  <div>
                      <h4 className="mb-2 font-semibold">Language</h4>
                      <Select defaultValue="spanish">
                          <SelectTrigger>
                              <SelectValue placeholder="Select language" />
                          </SelectTrigger>
                          <SelectContent>
                              <SelectItem value="spanish">Spanish</SelectItem>
                              <SelectItem value="french">French</SelectItem>
                              <SelectItem value="german">German</SelectItem>
                              <SelectItem value="italian">Italian</SelectItem>
                          </SelectContent>
                      </Select>
                  </div>
                  <div>
                    <h4 className="mb-2 font-semibold">Level</h4>
                    <div className="grid gap-2">
                      {filterLevels.map((level) => (
                        <div key={level.id} className="flex items-center space-x-2">
                          <Checkbox id={level.id} />
                          <label htmlFor={level.id} className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                            {level.label}
                          </label>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div>
                    <h4 className="mb-2 font-semibold">Category</h4>
                    <div className="grid gap-2">
                      {filterCategories.map((cat) => (
                        <div key={cat.id} className="flex items-center space-x-2">
                          <Checkbox id={cat.id} />
                          <label htmlFor={cat.id} className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                            {cat.label}
                          </label>
                        </div>
                      ))}
                    </div>
                  </div>
                  <Button variant="secondary" className='w-full'>Apply Filters</Button>
                </CardContent>
              </Card>
              <Card className="rounded-2xl shadow-sm">
                  <CardHeader>
                      <CardTitle>Completed</CardTitle>
                  </CardHeader>
                  <CardContent>
                      <p className="text-3xl font-bold">12</p>
                      <p className="text-sm text-muted-foreground">courses finished</p>
                      <Button variant="outline" className="mt-4 w-full">View Certificates</Button>
                  </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
