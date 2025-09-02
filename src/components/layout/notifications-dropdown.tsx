
'use client';

import Link from 'next/link';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Button } from '@/components/ui/button';
import { Bell, Check } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import { useAuth } from '@/context/auth-context';

const notifications = [
  {
    user: 'Klaus Mueller',
    avatar: 'https://picsum.photos/id/1011/100/100',
    action: 'replied to your comment on',
    target: 'Spanish B2 Practice',
    time: '5m ago',
  },
  {
    user: 'System',
    avatar: '',
    action: 'Your lesson with Jean Dupont is starting in 15 minutes.',
    target: '',
    time: '10m ago',
  },
  {
    user: 'Giulia Rossi',
    avatar: 'https://picsum.photos/id/1025/100/100',
    action: 'completed the',
    target: 'Italian for Travelers course.',
    time: '1h ago',
  },
];

export function NotificationsDropdown() {
  const { user } = useAuth();

  const getNotificationLink = () => {
    switch (user?.role) {
      case 'Admin':
        return '/admin/notifications';
      case 'Instructor':
        return '/instructor/notifications';
      case 'Student':
      default:
        return '/student/notifications';
    }
  };


  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon" className="relative rounded-full">
          <Bell className="h-5 w-5" />
          <span className="absolute right-0 top-0 flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75"></span>
            <span className="relative inline-flex h-2 w-2 rounded-full bg-primary"></span>
          </span>
          <span className="sr-only">Toggle notifications</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-80">
        <DropdownMenuLabel className="flex items-center justify-between">
          <span>Notifications</span>
          <Button variant="ghost" size="sm" className="h-auto px-2 py-1">
            <Check className="mr-1 h-4 w-4" />
            Mark all as read
          </Button>
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        {notifications.map((n, i) => (
          <DropdownMenuItem key={i} className="flex items-start gap-3">
            <Avatar className="h-8 w-8">
              {n.avatar && <AvatarImage src={n.avatar} alt={n.user} />}
              <AvatarFallback>{n.user.charAt(0)}</AvatarFallback>
            </Avatar>
            <div className="text-sm">
              <p className="text-wrap">
                <span className="font-semibold">{n.user}</span> {n.action}{' '}
                {n.target && <span className="font-semibold">{n.target}</span>}
              </p>
              <p className="text-xs text-muted-foreground">{n.time}</p>
            </div>
          </DropdownMenuItem>
        ))}
        <DropdownMenuSeparator />
         <DropdownMenuItem asChild className='justify-center p-0'>
            <Link href={getNotificationLink()} className="w-full text-center py-2">
                <Button variant="ghost" className='w-full'>View all notifications</Button>
            </Link>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
