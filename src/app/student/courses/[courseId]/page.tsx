
'use client';

import * as React from 'react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Progress } from '@/components/ui/progress';
import {
  PlayCircle,
  CheckCircle2,
  Lock,
  ChevronLeft,
} from 'lucide-react';
import Link from 'next/link';
import { Skeleton } from '@/components/ui/skeleton';
import { ScrollArea } from '@/components/ui/scroll-area';
import { use } from 'react';
import { PaywallDialog } from '@/components/courses/paywall-dialog';
import type { Subscription } from '@/types';

// --- Mock Data ---
const courseDetails = {
  id: 'course_1',
  title: 'Advanced Spanish',
  description:
    'Master the subjunctive mood, advanced grammar, and conversational nuances to speak Spanish with fluency and confidence.',
  instructor: {
    name: 'Maria Garcia',
    id: 'instructor1@example.com',
    avatar: 'https://picsum.photos/id/1027/100/100',
  },
  isPurchased: false, // Simulate that the user has not purchased the full course yet
  lessons: [
    { id: 1, title: 'Introduction to the Subjunctive', duration: '12:45', completed: true, videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ' },
    { id: 2, title: 'Subjunctive with Verbs of Emotion', duration: '15:20', completed: true, videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ' },
    { id: 3, title: 'Subjunctive in Adjective Clauses', duration: '18:30', completed: false, videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ' },
    { id: 4, title: 'The Past Subjunctive', duration: '20:10', completed: false, videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ' },
    { id: 5, title: 'Si Clauses and Hypotheticals', duration: '22:05', completed: false, videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ' },
    { id: 6, title: 'Advanced Conversational Phrases', duration: '14:55', completed: false, videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ' },
    { id: 7, title: 'Final Review and Practice', duration: '25:00', completed: false, videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ' },
  ]
};

type Lesson = (typeof courseDetails.lessons[0]) & { locked: boolean };

export default function CourseDetailPage({ params }: { params: { courseId: string } }) {
  // In a real app, you would fetch course data based on params.courseId
  const [isLoading, setIsLoading] = React.useState(true);
  const [course, setCourse] = React.useState(courseDetails);
  const [activeLesson, setActiveLesson] = React.useState<Lesson | null>(null);
  const [isPaywallOpen, setIsPaywallOpen] = React.useState(false);

  const FREE_LESSON_COUNT = 3;

  React.useEffect(() => {
    // Simulate loading
    const timer = setTimeout(() => {
      // In a real app, you would fetch this data from your API
      // The API should check the user's purchase status for this course.
      // const courseData = await fetch(`/api/courses/${params.courseId}`);
      // setCourse(await courseData.json());

      const lessonsWithLockState = courseDetails.lessons.map((lesson, index) => ({
        ...lesson,
        locked: index >= FREE_LESSON_COUNT && !courseDetails.isPurchased
      }));
      
      const hydratedCourse = {...courseDetails, lessons: lessonsWithLockState};
      setCourse(hydratedCourse);

      // Find the first unlocked, uncompleted lesson to start with
      const firstActiveLesson = lessonsWithLockState.find(l => !l.completed && !l.locked) || lessonsWithLockState[0];
      setActiveLesson(firstActiveLesson);
      setIsLoading(false);
    }, 1000);
    return () => clearTimeout(timer);
  }, []);

  const handleLessonSelect = (lesson: Lesson) => {
    if (lesson.locked) {
      setIsPaywallOpen(true);
    } else {
      setActiveLesson(lesson);
    }
  };
  
  const handleCompleteLesson = (lessonId: number, isCompleted: boolean) => {
    // In a real app, you'd send an API request here to update the DB
    // await fetch(`/api/lessons/${lessonId}/complete`, { method: 'POST' });
    setCourse(prevCourse => ({
        ...prevCourse,
        lessons: prevCourse.lessons.map(l => l.id === lessonId ? { ...l, completed: isCompleted } : l)
    }));
  }

  const handlePaymentSuccess = (subscription: Subscription) => {
    // This function is called after the simulated payment process.
    // In a real app, this would re-fetch the course data from the server,
    // which would now show `isPurchased: true` after the webhook has been processed.
    console.log('Payment successful! Unlocking course with new subscription:', subscription);
    setCourse(prevCourse => ({
      ...prevCourse,
      isPurchased: true,
      lessons: prevCourse.lessons.map(l => ({ ...l, locked: false }))
    }));
    setIsPaywallOpen(false);
    // Optionally, navigate to the first newly unlocked lesson
    const firstUnlockedLesson = course.lessons[FREE_LESSON_COUNT];
    if (firstUnlockedLesson) {
        setActiveLesson({ ...firstUnlockedLesson, locked: false });
    }
  }

  const completedLessons = course.lessons.filter(l => l.completed).length;
  const totalLessons = course.lessons.length;
  const courseProgress = totalLessons > 0 ? (completedLessons / totalLessons) * 100 : 0;

  if (isLoading) {
    return <CourseDetailSkeleton />;
  }

  return (
    <>
    <PaywallDialog 
        isOpen={isPaywallOpen}
        onOpenChange={setIsPaywallOpen}
        onConfirm={handlePaymentSuccess}
        courseTitle={course.title}
        courseId={course.id}
        instructorId={course.instructor.id}
    />
    <div className="flex w-full flex-col bg-background">
      <main className="flex-1 p-4 sm:px-6 md:p-8">
        <div className="mx-auto w-full max-w-screen-xl">
          <div className="mb-4">
            <Button variant="ghost" asChild>
                <Link href="/student/courses"><ChevronLeft className="mr-2 h-4 w-4" /> Back to Courses</Link>
            </Button>
          </div>
          <div className="grid gap-8 md:grid-cols-3">
            {/* Main Content: Video Player */}
            <div className="md:col-span-2">
              <Card className="overflow-hidden rounded-2xl shadow-sm">
                <div className="aspect-video w-full bg-muted">
                    {activeLesson ? (
                         <iframe width="100%" height="100%" src={activeLesson.videoUrl} title="YouTube video player" frameBorder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen></iframe>
                    ): (
                        <div className="flex h-full w-full items-center justify-center">
                            <p className="text-muted-foreground">Select a lesson to begin.</p>
                        </div>
                    )}
                </div>
                <CardHeader>
                  <CardTitle className="text-2xl">{activeLesson?.title || 'No lesson selected'}</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex items-center gap-3">
                      <Avatar className="h-10 w-10">
                        <AvatarImage src={course.instructor.avatar} />
                        <AvatarFallback>{course.instructor.name.charAt(0)}</AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="font-semibold">{course.instructor.name}</p>
                        <p className="text-sm text-muted-foreground">Instructor</p>
                      </div>
                    </div>
                    <Button>Download Resources</Button>
                  </div>
                </CardContent>
              </Card>
               <Card className="mt-6 rounded-2xl shadow-sm">
                    <CardHeader>
                        <CardTitle>About this course</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-muted-foreground">{course.description}</p>
                    </CardContent>
               </Card>
            </div>

            {/* Sidebar: Lesson List */}
            <div className="md:col-span-1">
              <Card className="rounded-2xl shadow-sm">
                <CardHeader>
                  <CardTitle>{course.title}</CardTitle>
                  <CardDescription>
                    {completedLessons} / {totalLessons} lessons completed
                  </CardDescription>
                  <Progress value={courseProgress} className="mt-2 h-2" />
                </CardHeader>
                <CardContent className="p-0">
                  <ScrollArea className="h-[60vh]">
                    <div className="flex flex-col">
                      {course.lessons.map(lesson => (
                        <div
                          key={lesson.id}
                           onClick={() => handleLessonSelect(lesson)}
                          className={`flex items-center gap-2 border-b p-4 transition-colors ${activeLesson?.id === lesson.id ? 'bg-muted' : ''} ${lesson.locked ? 'cursor-pointer opacity-60 hover:bg-muted/50' : 'cursor-pointer hover:bg-muted/50'}`}
                        >
                           <div className="flex flex-1 items-center gap-4 text-left">
                            <div>
                              {lesson.completed ? <CheckCircle2 className="h-6 w-6 text-green-500" /> : 
                              lesson.locked ? <Lock className="h-6 w-6 text-muted-foreground" /> :
                              <PlayCircle className="h-6 w-6 text-primary" />}
                            </div>
                            <div className="flex-1">
                              <p className="font-medium">{lesson.title}</p>
                              <p className="text-xs text-muted-foreground">{lesson.duration}</p>
                            </div>
                          </div>
                          {!lesson.locked && (
                            <Checkbox 
                                checked={lesson.completed} 
                                onCheckedChange={(checked) => handleCompleteLesson(lesson.id, !!checked)}
                                onClick={(e) => e.stopPropagation()} // Prevent parent onClick from firing
                            />
                          )}
                        </div>
                      ))}
                    </div>
                  </ScrollArea>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>
    </div>
    </>
  );
}


function CourseDetailSkeleton() {
    return (
        <div className="flex w-full flex-col bg-background">
            <main className="flex-1 p-4 sm:px-6 md:p-8">
                <div className="mx-auto w-full max-w-screen-xl">
                    <div className="mb-4">
                        <Skeleton className="h-9 w-36" />
                    </div>
                    <div className="grid gap-8 md:grid-cols-3">
                        <div className="md:col-span-2">
                            <Card className="overflow-hidden rounded-2xl">
                                <Skeleton className="aspect-video w-full" />
                                <CardHeader><Skeleton className="h-8 w-3/4" /></CardHeader>
                                <CardContent><Skeleton className="h-12 w-full" /></CardContent>
                            </Card>
                             <Card className="mt-6 rounded-2xl"><CardHeader><Skeleton className="h-6 w-1/4" /></CardHeader><CardContent><Skeleton className="h-20 w-full" /></CardContent></Card>
                        </div>
                        <div className="md:col-span-1">
                             <Card className="rounded-2xl">
                                <CardHeader>
                                    <Skeleton className="h-6 w-1/2" />
                                    <Skeleton className="h-4 w-3/4" />
                                    <Skeleton className="mt-2 h-2 w-full" />
                                </CardHeader>
                                <CardContent className="space-y-2 p-4">
                                    {Array.from({length: 5}).map((_, i) => (
                                        <div key={i} className="flex items-center gap-4">
                                            <Skeleton className="h-6 w-6" />
                                            <div className="flex-1 space-y-1"><Skeleton className="h-4 w-full" /><Skeleton className="h-3 w-16" /></div>
                                            <Skeleton className="h-5 w-5 rounded" />
                                        </div>
                                    ))}
                                </CardContent>
                            </Card>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    )
}
