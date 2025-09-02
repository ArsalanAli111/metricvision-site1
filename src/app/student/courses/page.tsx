
'use client';

import * as React from 'react';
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
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { Search, Download, Award, BookOpen } from 'lucide-react';
import { Checkbox } from '@/components/ui/checkbox';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Skeleton } from '@/components/ui/skeleton';
import Link from 'next/link';

// --- Mock Data Types ---
interface Instructor {
  id: string;
  name: string;
  avatar: string;
}
interface Course {
  id: string;
  title: string;
  instructor: string;
  instructorId: string;
  avatar: string;
  progress: number;
  image: string;
  imageHint: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
}
interface Certificate {
  title: string;
  date: string;
  authority: string;
}

// --- Mock Data Generation ---
const generateDummyData = () => {
    const instructors: Instructor[] = [
        { id: 'inst_1', name: 'Maria Garcia', avatar: 'https://picsum.photos/id/1027/100/100' },
        { id: 'inst_2', name: 'Jean Dupont', avatar: 'https://picsum.photos/id/1005/100/100' },
        { id: 'inst_3', name: 'Klaus Mueller', avatar: 'https://picsum.photos/id/1011/100/100' },
        { id: 'inst_4', name: 'Giulia Rossi', avatar: 'https://picsum.photos/id/1025/100/100' },
        { id: 'inst_5', name: 'Yuki Tanaka', avatar: 'https://picsum.photos/id/1035/100/100' },
    ];

    const allCourses: Course[] = Array.from({ length: 20 }, (_, i) => {
        const instructor = instructors[i % instructors.length];
        const levels: ['Beginner', 'Intermediate', 'Advanced'] = ['Beginner', 'Intermediate', 'Advanced'];
        return {
            id: `course_${i + 1}`,
            title: `Language Course ${i + 1}`,
            instructor: instructor.name,
            instructorId: instructor.id,
            avatar: instructor.avatar,
            progress: 0,
            image: `https://picsum.photos/seed/course${i+1}/600/400`,
            imageHint: 'language education',
            level: levels[i % 3],
        };
    });

    const enrolledCourseIds = ['course_1', 'course_4', 'course_7', 'course_12', 'course_18'];
    const myCourses = allCourses
        .filter(course => enrolledCourseIds.includes(course.id))
        .map(course => ({ ...course, progress: Math.floor(Math.random() * 80) + 10 }));
    
    enrolledCourseIds.forEach(id => {
        const courseIndex = allCourses.findIndex(c => c.id === id);
        if(courseIndex !== -1) {
            const myCourse = myCourses.find(mc => mc.id === id);
            if(myCourse) allCourses[courseIndex].progress = myCourse.progress;
        }
    });

    const certificates: Certificate[] = [
        { title: 'Italian for Travelers', date: '2023-09-15', authority: 'LangLearn Certified' },
        { title: 'Beginner Portuguese', date: '2023-05-20', authority: 'LangLearn Certified' }
    ];

    return { allCourses, myCourses, certificates };
};


const filterLevels = [
  { id: 'beginner', label: 'Beginner' }, { id: 'intermediate', label: 'Intermediate' }, { id: 'advanced', label: 'Advanced' },
];
const filterCategories = [
    { id: 'grammar', label: 'Grammar' }, { id: 'conversation', label: 'Conversation' }, { id: 'vocabulary', label: 'Vocabulary' }, { id: 'business', label: 'Business' },
];

export default function CoursesPage() {
  const [isLoading, setIsLoading] = React.useState(true);
  const [allCourses, setAllCourses] = React.useState<Course[]>([]);
  const [myCourses, setMyCourses] = React.useState<Course[]>([]);
  const [filteredCourses, setFilteredCourses] = React.useState<Course[]>([]);
  const [certificates, setCertificates] = React.useState<Certificate[]>([]);
  const [searchQuery, setSearchQuery] = React.useState('');
  const [selectedLevels, setSelectedLevels] = React.useState<string[]>([]);
  
  React.useEffect(() => {
    // Simulate fetching data
    const timer = setTimeout(() => {
      const data = generateDummyData();
      setAllCourses(data.allCourses);
      setFilteredCourses(data.allCourses);
      setMyCourses(data.myCourses);
      setCertificates(data.certificates);
      setIsLoading(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  React.useEffect(() => {
    let coursesToFilter = allCourses;

    // Filter by search query
    if (searchQuery) {
        coursesToFilter = coursesToFilter.filter(course =>
            course.title.toLowerCase().includes(searchQuery.toLowerCase())
        );
    }
    
    // Filter by selected levels
    if (selectedLevels.length > 0) {
        coursesToFilter = coursesToFilter.filter(course =>
            selectedLevels.includes(course.level.toLowerCase())
        );
    }

    setFilteredCourses(coursesToFilter);
  }, [searchQuery, selectedLevels, allCourses]);


  const handleLevelChange = (levelId: string, checked: boolean) => {
    setSelectedLevels(prev => 
        checked ? [...prev, levelId] : prev.filter(l => l !== levelId)
    );
  }

  const renderCourseSkeletons = (count: number) => {
    return Array.from({ length: count }).map((_, i) => (
      <Card key={`skel-course-${i}`} className="flex flex-col overflow-hidden rounded-2xl">
        <CardHeader className="h-48 w-full p-0">
          <Skeleton className="h-full w-full" />
        </CardHeader>
        <CardContent className="flex flex-1 flex-col p-4">
          <Skeleton className="mb-2 h-6 w-3/4" />
          <div className="mb-4 flex items-center gap-2">
            <Skeleton className="h-8 w-8 rounded-full" />
            <Skeleton className="h-4 w-1/2" />
          </div>
          <div className="mt-auto">
            <Skeleton className="h-5 w-full" />
          </div>
        </CardContent>
        <CardFooter className="p-4 pt-0">
          <Skeleton className="h-10 w-full" />
        </CardFooter>
      </Card>
    ));
  }

  return (
    <div className="flex w-full flex-col bg-background">
      <main className="flex-1 p-4 sm:px-6 md:p-8">
        <div className="mx-auto w-full max-w-screen-xl">
          <div className="mb-8">
            <h1 className="text-3xl font-bold tracking-tight">Courses</h1>
            <p className="text-lg text-muted-foreground">Expand your language skills.</p>
          </div>
          <Tabs defaultValue="my-courses">
            <TabsList className='mb-6'>
                <TabsTrigger value="my-courses">My Courses</TabsTrigger>
                <TabsTrigger value="all-courses">All Courses</TabsTrigger>
                <TabsTrigger value="certificates">Certificates</TabsTrigger>
            </TabsList>
            <TabsContent value="my-courses">
                {isLoading && (
                     <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                        {renderCourseSkeletons(3)}
                     </div>
                )}
                {!isLoading && myCourses.length > 0 && (
                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                        {myCourses.map((course) => (
                          <Card key={course.id} className="flex flex-col overflow-hidden rounded-2xl shadow-sm transition-all hover:shadow-lg">
                            <CardHeader className="relative h-48 w-full p-0">
                              <Image src={course.image} alt={course.title} fill className="object-cover" data-ai-hint={course.imageHint} />
                            </CardHeader>
                            <CardContent className="flex flex-1 flex-col p-4">
                              <h3 className="mb-2 text-lg font-bold">{course.title}</h3>
                              <div className="mb-4 flex items-center gap-2">
                                <Avatar className="h-8 w-8"><Image src={course.avatar} alt={course.instructor} width={32} height={32} data-ai-hint="person" /><AvatarFallback>{course.instructor.charAt(0)}</AvatarFallback></Avatar>
                                <span className="text-sm text-muted-foreground">{course.instructor}</span>
                              </div>
                              <div className="mt-auto">
                                <div className="mb-2 flex justify-between text-sm"><span className="font-medium">Progress</span><span className="font-bold">{course.progress}%</span></div>
                                <Progress value={course.progress} className="h-2" />
                              </div>
                            </CardContent>
                            <CardFooter className="p-4 pt-0">
                              <Button asChild className="w-full">
                                <Link href={`/student/courses/${course.id}`}>Continue Learning</Link>
                              </Button>
                            </CardFooter>
                          </Card>
                        ))}
                    </div>
                )}
                 {!isLoading && myCourses.length === 0 && (
                    <div className="flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-muted bg-background/50 py-24 text-center">
                        <BookOpen className="h-16 w-16 text-muted-foreground/50" />
                        <h3 className="mt-6 text-2xl font-semibold">No Courses Yet</h3>
                        <p className="mt-2 text-muted-foreground">You haven&apos;t enrolled in any courses. Let&apos;s find one for you!</p>
                        <Button asChild className="mt-6">
                            <Link href="/student/courses?tab=all-courses">Browse Courses</Link>
                        </Button>
                    </div>
                )}
            </TabsContent>
            <TabsContent value="all-courses">
              <div className="grid gap-8 md:grid-cols-[280px_1fr]">
                <div className="grid auto-rows-max items-start gap-6">
                  <Card className="rounded-2xl shadow-sm transition-all hover:shadow-lg"><CardHeader><CardTitle>Filters</CardTitle><CardDescription>Refine your course search</CardDescription></CardHeader>
                    <CardContent className="grid gap-6">
                      <div className="relative">
                        <Input
                            placeholder="Search courses..."
                            className="pl-10"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                         />
                        <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
                      </div>
                      <div><h4 className="mb-2 font-semibold">Language</h4><Select defaultValue="all"><SelectTrigger><SelectValue placeholder="Select language" /></SelectTrigger><SelectContent><SelectItem value="all">All Languages</SelectItem><SelectItem value="spanish">Spanish</SelectItem><SelectItem value="french">French</SelectItem><SelectItem value="german">German</SelectItem><SelectItem value="italian">Italian</SelectItem></SelectContent></Select></div>
                      <div>
                        <h4 className="mb-2 font-semibold">Level</h4>
                        <div className="grid gap-2">
                            {filterLevels.map((level) => (
                                <div key={level.id} className="flex items-center space-x-2">
                                    <Checkbox 
                                        id={`filter-${level.id}`} 
                                        onCheckedChange={(checked) => handleLevelChange(level.id, !!checked)}
                                    />
                                    <label htmlFor={`filter-${level.id}`} className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                                        {level.label}
                                    </label>
                                </div>
                            ))}
                        </div>
                      </div>
                      <div><h4 className="mb-2 font-semibold">Category</h4><div className="grid gap-2">{filterCategories.map((cat) => (<div key={cat.id} className="flex items-center space-x-2"><Checkbox id={`filter-${cat.id}`} /><label htmlFor={`filter-${cat.id}`} className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">{cat.label}</label></div>))}</div></div>
                    </CardContent>
                  </Card>
                </div>
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
                    {isLoading ? renderCourseSkeletons(9) : filteredCourses.map((course) => (
                      <Card key={course.id} className="flex flex-col overflow-hidden rounded-2xl shadow-sm transition-all hover:shadow-lg">
                        <CardHeader className="relative h-48 w-full p-0"><Image src={course.image} alt={course.title} fill className="object-cover" data-ai-hint={course.imageHint} /></CardHeader>
                        <CardContent className="flex flex-1 flex-col p-4">
                          <h3 className="mb-2 text-lg font-bold">{course.title}</h3>
                           <div className="mb-4 flex items-center gap-2"><Avatar className="h-8 w-8"><Image src={course.avatar} alt={course.instructor} width={32} height={32} data-ai-hint="person" /><AvatarFallback>{course.instructor.charAt(0)}</AvatarFallback></Avatar><span className="text-sm text-muted-foreground">{course.instructor}</span></div>
                          <div className="mt-auto">{course.progress > 0 ? (<><div className="mb-2 flex justify-between text-sm"><span className="font-medium">Progress</span><span className="font-bold">{course.progress}%</span></div><Progress value={course.progress} className="h-2" /></>) : (<p className="text-sm text-muted-foreground">Not started</p>)}</div>
                        </CardContent>
                        <CardFooter className="p-4 pt-0">
                            <Button asChild className="w-full" variant={course.progress > 0 ? 'secondary' : 'default'}>
                                {course.progress > 0 ? (
                                    <Link href={`/student/courses/${course.id}`}>Continue Learning</Link>
                                ) : (
                                    <Link href={`/student/courses/${course.id}`}>Enroll Now</Link> 
                                )}
                            </Button>
                        </CardFooter>
                      </Card>
                    ))}
                </div>
              </div>
            </TabsContent>
            <TabsContent value="certificates">
                <Card className="rounded-2xl shadow-sm">
                    <CardHeader><CardTitle>My Certificates</CardTitle><CardDescription>Your completed courses and official certificates.</CardDescription></CardHeader>
                    <CardContent className="grid gap-4 md:grid-cols-2">
                        {isLoading ? (
                            Array.from({length: 2}).map((_, i) => (
                                <div key={i} className="flex items-center gap-4 p-4 rounded-lg border">
                                    <Skeleton className="h-12 w-12 rounded-lg" />
                                    <div className="flex-1 space-y-2">
                                        <Skeleton className="h-5 w-3/4" />
                                        <Skeleton className="h-4 w-1/2" />
                                    </div>
                                    <Skeleton className="h-9 w-9" />
                                </div>
                            ))
                        ) : certificates.map(cert => (
                            <Card key={cert.title} className="flex items-center gap-4 p-4 transition-all hover:shadow-md">
                                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10"><Award className="h-7 w-7 text-primary" /></div>
                                <div className="flex-1"><p className="font-semibold">{cert.title}</p><p className="text-sm text-muted-foreground">Completed on {cert.date}</p></div>
                                <Button variant="outline" size="icon"><Download className="h-5 w-5" /><span className="sr-only">Download Certificate</span></Button>
                            </Card>
                        ))}
                    </CardContent>
                </Card>
            </TabsContent>
          </Tabs>
        </div>
      </main>
    </div>
  );
}
