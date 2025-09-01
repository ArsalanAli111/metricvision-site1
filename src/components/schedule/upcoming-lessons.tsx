
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import Image from 'next/image';
import { Button } from '@/components/ui/button';

const scheduleItems = [
  {
    time: '12:00',
    date: 'Oct 23',
    course: 'Spanish B2',
    level: 'Advanced',
    mentorAvatar: 'https://picsum.photos/id/1027/100/100',
    mentorName: 'Maria Garcia',
  },
  {
    time: '14:30',
    date: 'Oct 25',
    course: 'French A1',
    level: 'Beginner',
    mentorAvatar: 'https://picsum.photos/id/1005/100/100',
    mentorName: 'Jean Dupont',
  },
   {
    time: '16:00',
    date: 'Oct 25',
    course: 'German B1',
    level: 'Intermediate',
    mentorAvatar: 'https://picsum.photos/id/1011/100/100',
    mentorName: 'Klaus Mueller',
  },
];

export function UpcomingLessons() {
  return (
    <Card className="rounded-2xl shadow-sm">
      <CardHeader>
        <CardTitle>Upcoming Lessons</CardTitle>
      </CardHeader>
      <CardContent className="grid gap-3">
        {scheduleItems.map((item) => (
          <div key={item.course} className="flex items-center gap-4 rounded-lg border p-3 transition-colors hover:bg-muted">
            <div className="flex flex-col items-center rounded-md bg-muted px-3 py-1">
              <p className="text-sm text-muted-foreground">{item.date.split(' ')[0]}</p>
              <p className="text-lg font-bold">{item.date.split(' ')[1]}</p>
            </div>
            <div className="flex-1">
              <p className="font-semibold">{item.course}</p>
              <p className="text-sm text-muted-foreground">{item.time}</p>
            </div>
            <Button variant="ghost" size="sm">Join</Button>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
