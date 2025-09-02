
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Video, Calendar, Clock } from 'lucide-react';

const scheduleItems = [
  {
    time: '12:00 PM',
    date: 'Today',
    course: 'Spanish B2 Practice',
    mentorAvatar: 'https://picsum.photos/id/1027/100/100',
    mentorName: 'Maria Garcia',
  },
  {
    time: '2:30 PM',
    date: 'Tomorrow',
    course: 'French A1 Review',
    mentorAvatar: 'https://picsum.photos/id/1005/100/100',
    mentorName: 'Jean Dupont',
  },
];

export function UpcomingSchedule() {
  return (
    <Card className="rounded-2xl shadow-sm transition-all hover:shadow-lg">
      <CardHeader>
        <CardTitle className="text-lg font-bold">Upcoming Schedule</CardTitle>
      </CardHeader>
      <CardContent className="grid gap-4">
        {scheduleItems.map((item) => (
          <div key={item.course} className="flex items-center gap-4">
            <div className="flex-1">
              <p className="font-semibold">{item.course}</p>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Avatar className="h-5 w-5">
                    <AvatarImage src={item.mentorAvatar} alt={item.mentorName} />
                    <AvatarFallback>{item.mentorName.charAt(0)}</AvatarFallback>
                </Avatar>
                <span>{item.mentorName}</span>
              </div>
              <div className="mt-2 flex items-center gap-4 text-xs text-muted-foreground">
                <div className="flex items-center gap-1.5">
                    <Calendar className="h-3.5 w-3.5" />
                    <span>{item.date}</span>
                </div>
                <div className="flex items-center gap-1.5">
                    <Clock className="h-3.5 w-3.5" />
                    <span>{item.time}</span>
                </div>
              </div>
            </div>
            <Button variant="ghost" size="icon">
                <Video className="h-5 w-5" />
            </Button>
          </div>
        ))}
      </CardContent>
       <CardFooter>
        <Button asChild variant="secondary" className="w-full">
            <Link href="/student/schedule">View Full Schedule</Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
