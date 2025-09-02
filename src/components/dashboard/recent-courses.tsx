
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import Image from 'next/image';
import Link from 'next/link';

const courses = [
  {
    title: 'Advanced Spanish',
    progress: 75,
    image: 'https://picsum.photos/seed/course1/600/400',
    imageHint: 'spain architecture',
  },
  {
    title: 'Beginner French',
    progress: 30,
    image: 'https://picsum.photos/seed/course2/600/400',
    imageHint: 'paris eiffel tower',
  },
  {
    title: 'Intermediate German',
    progress: 50,
    image: 'https://picsum.photos/seed/course3/600/400',
    imageHint: 'germany castle',
  },
];

export function RecentCourses() {
  return (
    <Card className="rounded-2xl shadow-sm transition-all hover:shadow-lg">
      <CardHeader>
        <CardTitle className="text-lg font-bold">Recent Courses</CardTitle>
        <CardDescription>Continue where you left off.</CardDescription>
      </CardHeader>
      <CardContent className="grid gap-4">
        {courses.map((course) => (
          <div key={course.title} className="flex items-center gap-4">
            <Image
                src={course.image}
                alt={course.title}
                width={80}
                height={53}
                className="rounded-md object-cover"
                data-ai-hint={course.imageHint}
            />
            <div className="flex-1">
              <p className="font-semibold">{course.title}</p>
              <Progress value={course.progress} className="mt-2 h-2" />
            </div>
            <div className="text-right">
              <p className="font-bold">{course.progress}%</p>
            </div>
          </div>
        ))}
      </CardContent>
      <CardFooter>
        <Button asChild variant="secondary" className="w-full">
            <Link href="/student/courses">View All Courses</Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
