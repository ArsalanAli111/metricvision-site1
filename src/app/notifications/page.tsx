
'use client';

import * as React from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Bell, FileText, Star, Check } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';

// --- Mock Data Types ---
interface Notification {
  id: number;
  icon: React.ElementType;
  title: string;
  description: string;
  time: string;
  read: boolean;
}

// --- Mock Data Generation ---
const generateDummyNotifications = (): Notification[] => [
  {
    id: 1,
    icon: Bell,
    title: 'Upcoming Lesson Reminder',
    description: 'Your Spanish B2 Practice session with Maria Garcia is tomorrow at 12:00 PM.',
    time: '2h ago',
    read: false,
  },
  {
    id: 2,
    icon: Star,
    title: 'New Achievement Unlocked!',
    description: 'You earned the "Perfect Week" badge for studying 7 days in a row.',
    time: '1d ago',
    read: false,
  },
  {
    id: 3,
    icon: FileText,
    title: 'Course Update',
    description: 'A new module "Advanced Subjunctive" has been added to your Advanced Spanish course.',
    time: '3d ago',
    read: true,
  },
  {
    id: 4,
    icon: Bell,
    title: 'Grade Notification',
    description: 'Your assignment for "Beginner French - Lesson 3" has been graded. You scored 92%.',
    time: '4d ago',
    read: true,
  },
];

export default function NotificationsPage() {
  const [isLoading, setIsLoading] = React.useState(true);
  const [notifications, setNotifications] = React.useState<Notification[]>([]);

  React.useEffect(() => {
    // Simulate fetching data
    const timer = setTimeout(() => {
      setNotifications(generateDummyNotifications());
      setIsLoading(false);
    }, 1000);
    return () => clearTimeout(timer);
  }, []);

  const markAllAsRead = () => {
    setNotifications(notifications.map(n => ({ ...n, read: true })));
  };

  const renderNotificationSkeletons = (count: number) => {
    return Array.from({ length: count }).map((_, i) => (
      <div key={`skel-notify-${i}`} className="flex items-start gap-4 border-b p-4 last:border-b-0">
        <Skeleton className="h-10 w-10 shrink-0 rounded-lg" />
        <div className="flex-1 space-y-2">
          <Skeleton className="h-5 w-3/4" />
          <Skeleton className="h-4 w-full" />
        </div>
        <Skeleton className="h-4 w-12" />
      </div>
    ));
  };
  
  const NotificationList = ({ items }: { items: Notification[] }) => (
    items.length > 0 ? (
      items.map((notification) => (
        <div key={notification.id} className={`flex items-start gap-4 border-b p-4 last:border-b-0 ${!notification.read ? 'bg-primary/5' : ''}`}>
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">
            <notification.icon className="h-6 w-6 text-primary" />
          </div>
          <div className="flex-1">
            <p className="font-semibold">{notification.title}</p>
            <p className="text-sm text-muted-foreground">{notification.description}</p>
          </div>
          <div className="text-right text-xs text-muted-foreground">
            <p>{notification.time}</p>
            {!notification.read && (
              <div className="mt-2 flex justify-end">
                <span className="flex h-2 w-2 rounded-full bg-primary" title="Unread"></span>
              </div>
            )}
          </div>
        </div>
      ))
    ) : (
      <div className="p-10 text-center text-muted-foreground">
        <Bell className="mx-auto h-12 w-12" />
        <p className="mt-4">No notifications here.</p>
      </div>
    )
  );

  return (
    <main className="flex-1 p-4 sm:px-6 md:p-8">
      <div className="mx-auto w-full max-w-screen-lg">
        <div className="mb-8">
          <h1 className="text-3xl font-bold tracking-tight">Notifications</h1>
          <p className="text-lg text-muted-foreground">Review your recent alerts and updates.</p>
        </div>
        <Card className="rounded-2xl shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>All Notifications</CardTitle>
            <Button variant="outline" onClick={markAllAsRead} disabled={isLoading || notifications.every(n => n.read)}>
              <Check className="mr-2 h-4 w-4" />
              Mark all as read
            </Button>
          </CardHeader>
          <CardContent className="p-0">
            <Tabs defaultValue="all">
              <TabsList className="w-full justify-start rounded-none border-b bg-transparent p-0 px-6">
                <TabsTrigger value="all">All</TabsTrigger>
                <TabsTrigger value="unread">Unread</TabsTrigger>
              </TabsList>
              <TabsContent value="all">
                {isLoading ? renderNotificationSkeletons(4) : <NotificationList items={notifications} />}
              </TabsContent>
              <TabsContent value="unread">
                 {isLoading ? renderNotificationSkeletons(2) : <NotificationList items={notifications.filter(n => !n.read)} />}
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
