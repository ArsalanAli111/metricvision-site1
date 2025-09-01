import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import Image from 'next/image';

const scheduleItems = [
  {
    time: '12:00',
    course: 'Spanish B2',
    level: 'Advanced',
    mentorAvatar: 'https://picsum.photos/id/1027/100/100',
    mentorName: 'Maria Garcia',
  },
  {
    time: '14:30',
    course: 'French A1',
    level: 'Beginner',
    mentorAvatar: 'https://picsum.photos/id/1005/100/100',
    mentorName: 'Jean Dupont',
  },
   {
    time: '16:00',
    course: 'German B1',
    level: 'Intermediate',
    mentorAvatar: 'https://picsum.photos/id/1011/100/100',
    mentorName: 'Klaus Mueller',
  },
];

export function Schedule() {
  return (
    <Card className="rounded-2xl shadow-sm transition-all hover:shadow-md">
      <CardHeader>
        <CardTitle className="text-lg font-bold">My schedule</CardTitle>
      </CardHeader>
      <CardContent className="grid gap-3">
        {scheduleItems.map((item) => (
          <div key={item.course} className="flex items-center gap-4 rounded-lg border p-3 transition-all hover:bg-muted/50">
            <div className="flex flex-col items-center">
              <p className="text-lg font-bold">{item.time.split(':')[0]}</p>
              <p className="text-sm text-muted-foreground">{item.time.split(':')[1]}</p>
            </div>
            <div className="h-10 w-px bg-border" />
            <div className="flex-1">
              <p className="font-semibold">{item.course}</p>
              <Badge variant="secondary" className="font-normal">{item.level}</Badge>
            </div>
            <Avatar className="h-10 w-10">
              <Image src={item.mentorAvatar} alt={item.mentorName} width={40} height={40} data-ai-hint="person" />
              <AvatarFallback>{item.mentorName.charAt(0)}</AvatarFallback>
            </Avatar>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
