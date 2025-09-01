
'use client';

import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { ScrollArea, ScrollBar } from '@/components/ui/scroll-area';
import { useIsMobile } from '@/hooks/use-mobile';
import { cn } from '@/lib/utils';
import React from 'react';
import {
  startOfWeek,
  eachDayOfInterval,
  format,
  isToday,
  subWeeks,
  addWeeks,
  endOfWeek,
} from 'date-fns';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Skeleton } from '../ui/skeleton';

export interface ScheduleItem {
  id: string;
  day: string;
  time: string;
  course: string;
  level: string;
  mentorAvatar: string;
  mentorName: string;
  bgColor: string;
  borderColor: string;
}

interface CalendarViewProps {
  events?: ScheduleItem[];
  onEventClick?: (event: ScheduleItem) => void;
}


export function CalendarView({ events = [], onEventClick = () => {} }: CalendarViewProps) {
  const [currentDate, setCurrentDate] = React.useState(new Date());
  const [isMounted, setIsMounted] = React.useState(false);
  const timeSlots = Array.from({ length: 12 }, (_, i) => `${8 + i}:00`);
  const isMobile = useIsMobile();

  React.useEffect(() => {
    // This hook ensures that the component is fully mounted on the client
    // before we render any logic that depends on the current date or window size.
    setIsMounted(true);
  }, []);

  const start = startOfWeek(currentDate, { weekStartsOn: 0 }); // Sunday
  const end = endOfWeek(currentDate, { weekStartsOn: 0 });
  
  const allDays = eachDayOfInterval({ start, end }).map(date => ({
    date: format(date, 'd'),
    name: format(date, 'E'),
    isToday: isToday(date),
    fullDate: date,
  }));

  const todayIndex = allDays.findIndex(d => d.isToday);
  let daysOfWeek = allDays;
  if(isMobile && isMounted) {
    if (todayIndex > -1 && todayIndex < allDays.length - 2) {
       daysOfWeek = allDays.slice(todayIndex, todayIndex + 3);
    } else if (todayIndex > allDays.length - 3) {
        daysOfWeek = allDays.slice(allDays.length - 3);
    }
     else {
        daysOfWeek = allDays.slice(0,3);
    }
  }

  const handlePrevWeek = () => {
    setCurrentDate(subWeeks(currentDate, 1));
  };

  const handleNextWeek = () => {
    setCurrentDate(addWeeks(currentDate, 1));
  };
  
  const handleToday = () => {
    setCurrentDate(new Date());
  }

  const renderSkeleton = () => (
    <Card className="rounded-2xl shadow-sm">
      <CardContent className="p-0">
        <div className="flex items-center justify-between border-b p-4">
          <div className="flex items-center gap-2">
            <Skeleton className="h-9 w-20" />
            <Skeleton className="h-9 w-9" />
            <Skeleton className="h-9 w-9" />
          </div>
          <Skeleton className="h-6 w-32" />
        </div>
        <Skeleton className="h-[768px] w-full" />
      </CardContent>
    </Card>
  )

  if (!isMounted) {
    return renderSkeleton();
  }


  return (
    <Card className="rounded-2xl shadow-sm">
      <CardContent className="p-0">
        <div className="flex items-center justify-between border-b p-4">
            <div className="flex items-center gap-2">
                <Button onClick={handleToday} variant="outline">Today</Button>
                <Button onClick={handlePrevWeek} variant="ghost" size="icon"><ChevronLeft className="h-5 w-5" /></Button>
                <Button onClick={handleNextWeek} variant="ghost" size="icon"><ChevronRight className="h-5 w-5" /></Button>
            </div>
            <h2 className="text-lg font-semibold">
                {format(currentDate, 'MMMM yyyy')}
            </h2>
        </div>
        <ScrollArea className="w-full whitespace-nowrap">
        <div 
          className={cn(
            "grid",
            isMobile ? "grid-cols-[auto_repeat(3,1fr)]" : "grid-cols-[auto_repeat(7,1fr)]"
          )}
        >
          {/* Time Gutter */}
          <div className="sticky left-0 z-10 flex flex-col border-r bg-background">
            <div className="h-20 border-b"></div>
            {timeSlots.map((time) => (
              <div key={time} className="relative flex h-24 items-center justify-center px-4">
                <span className="text-xs text-muted-foreground">{time}</span>
              </div>
            ))}
          </div>

          {/* Week Columns */}
          {daysOfWeek.map((day) => (
            <div key={day.name+day.date} className="relative flex min-w-40 flex-col border-r last:border-r-0">
              <div className="flex h-20 flex-col items-center justify-center gap-1 border-b">
                <span className="text-sm text-muted-foreground">{day.name}</span>
                <span className={`flex h-8 w-8 items-center justify-center rounded-full text-base font-semibold ${day.isToday ? 'bg-primary text-primary-foreground' : ''}`}>
                  {day.date}
                </span>
              </div>
               {/* Grid lines */}
              {timeSlots.map((time) => (
                <div key={`${day.date}-${time}`} className="h-24 border-b"></div>
              ))}
              
              {/* Scheduled Items */}
              <div className="absolute top-20 left-0 right-0 bottom-0 p-2">
              {events.filter(e => e.day === day.date).map((item) => (
                <Card
                  key={item.id}
                  onClick={() => onEventClick(item)}
                  className={cn(
                    'absolute w-[calc(100%-1rem)] cursor-pointer overflow-hidden rounded-lg border-l-4 p-3 shadow-md transition-all hover:shadow-xl',
                    item.bgColor,
                    item.borderColor
                  )}
                  style={{
                    top: `${(parseInt(item.time.split(':')[0]) - 8) * 6 + 0.5}rem`, // 6rem per hour, 8am start
                    height: '6rem',
                  }}
                >
                  <div className="flex h-full flex-col">
                    <p className="text-xs font-semibold text-foreground/80">{item.time}</p>
                    <p className="font-bold text-foreground">{item.course}</p>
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
        <ScrollBar orientation="horizontal" />
        </ScrollArea>
      </CardContent>
    </Card>
  );
}
