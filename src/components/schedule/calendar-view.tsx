'use client';

import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { ScrollArea, ScrollBar } from '@/components/ui/scroll-area';
import { useIsMobile } from '@/hooks/use-mobile';
import React from 'react';

const allDaysOfWeek = [
  { name: 'Mon', date: 21, isToday: false },
  { name: 'Tue', date: 22, isToday: false },
  { name: 'Wed', date: 23, isToday: true },
  { name: 'Thu', date: 24, isToday: false },
  { name: 'Fri', date: 25, isToday: false },
  { name: 'Sat', date: 26, isToday: false },
  { name: 'Sun', date: 27, isToday: false },
];

const schedule = {
  '23': [
    {
      time: '10:00 - 11:00',
      course: 'Spanish B2',
      level: 'Advanced',
      mentorAvatar: 'https://picsum.photos/id/1027/100/100',
      mentorName: 'Maria Garcia',
      bgColor: 'bg-purple-100',
      borderColor: 'border-purple-500',
    },
  ],
  '25': [
    {
      time: '14:30 - 15:30',
      course: 'French A1',
      level: 'Beginner',
      mentorAvatar: 'https://picsum.photos/id/1005/100/100',
      mentorName: 'Jean Dupont',
      bgColor: 'bg-blue-100',
      borderColor: 'border-blue-500',
    },
    {
      time: '16:00 - 17:00',
      course: 'German B1',
      level: 'Intermediate',
      mentorAvatar: 'https://picsum.photos/id/1011/100/100',
      mentorName: 'Klaus Mueller',
      bgColor: 'bg-green-100',
      borderColor: 'border-green-500',
    },
  ],
};


export function CalendarView() {
  const isMobile = useIsMobile();
  const [daysOfWeek, setDaysOfWeek] = React.useState(allDaysOfWeek);
  const timeSlots = Array.from({ length: 12 }, (_, i) => `${8 + i}:00`);

  React.useEffect(() => {
    if (isMobile) {
      const todayIndex = allDaysOfWeek.findIndex(d => d.isToday);
      // Show today and the next two days. Handle case where today is near the end of the week.
      const startIndex = Math.max(0, todayIndex);
      const endIndex = Math.min(allDaysOfWeek.length, startIndex + 3);
      setDaysOfWeek(allDaysOfWeek.slice(startIndex, endIndex));
    } else {
      setDaysOfWeek(allDaysOfWeek);
    }
  }, [isMobile]);

  return (
    <Card className="rounded-2xl shadow-sm">
      <CardContent className="p-0">
        <ScrollArea className="w-full whitespace-nowrap">
        <div className={`grid grid-cols-[auto_1fr]`}>
          {/* Time Gutter */}
          <div className="flex flex-col border-r">
            <div className="h-20 border-b"></div>
            {timeSlots.map((time) => (
              <div key={time} className="relative flex h-24 items-center justify-center px-4">
                <span className="text-xs text-muted-foreground">{time}</span>
              </div>
            ))}
          </div>

          {/* Week Columns */}
          <div className={`grid grid-cols-${daysOfWeek.length}`}>
            {daysOfWeek.map((day) => (
              <div key={day.name} className="relative flex min-w-40 flex-col border-r last:border-r-0">
                <div className="flex h-20 flex-col items-center justify-center gap-1 border-b">
                  <span className="text-sm text-muted-foreground">{day.name}</span>
                  <span className={`flex h-8 w-8 items-center justify-center rounded-full text-base font-semibold ${day.isToday ? 'bg-primary text-primary-foreground' : ''}`}>
                    {day.date}
                  </span>
                </div>
                 {/* Grid lines */}
                {timeSlots.map((time, index) => (
                  <div key={`${day.date}-${time}`} className="h-24 border-b"></div>
                ))}
                
                {/* Scheduled Items */}
                <div className="absolute top-20 left-0 right-0 bottom-0 p-2">
                {(schedule[day.date.toString()] || []).map((item) => (
                  <Card
                    key={item.course}
                    className={`absolute w-[calc(100%-1rem)] cursor-pointer overflow-hidden rounded-lg border-l-4 p-3 shadow-md transition-all hover:shadow-xl hover:border-primary ${item.bgColor} ${item.borderColor}`}
                    style={{
                      top: `${(parseInt(item.time.split(':')[0]) - 8) * 6 + 0.5}rem`, // 6rem per hour, 8am start
                      height: '6rem',
                    }}
                  >
                    <div className="flex h-full flex-col">
                      <p className="text-xs font-semibold">{item.time}</p>
                      <p className="font-bold">{item.course}</p>
                      <div className="mt-auto flex items-center justify-between">
                        <Badge variant="secondary" className="font-normal">{item.level}</Badge>
                         <Avatar className="h-6 w-6">
                            <Image src={item.mentorAvatar} alt={item.mentorName} width={24} height={24} data-ai-hint="person" />
                            <AvatarFallback>{item.mentorName.charAt(0)}</AvatarFallback>
                        </Avatar>
                      </div>
                    </div>
                  </Card>
                ))}
                </div>
              </div>
            ))}
          </div>
        </div>
        <ScrollBar orientation="horizontal" />
        </ScrollArea>
      </CardContent>
    </Card>
  );
}
