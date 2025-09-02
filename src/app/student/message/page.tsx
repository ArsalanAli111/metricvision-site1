
'use client';

import * as React from 'react';
import { ChatWindow } from '@/components/message/chat-window';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { PenSquare, Bell } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Skeleton } from '@/components/ui/skeleton';

export interface Announcement {
    id: string;
    title: string;
    content: string;
    time: string;
}

const generateDummyAnnouncements = (): Announcement[] => [
    {
        id: 'anno-1',
        title: 'Scheduled Maintenance',
        content: 'Our platform will be undergoing scheduled maintenance on Sunday from 2:00 AM to 4:00 AM EST. The service may be temporarily unavailable.',
        time: '3 days ago'
    },
    {
        id: 'anno-2',
        title: 'New Feature: VR Practice Rooms',
        content: 'We are excited to launch our new VR practice rooms! Immerse yourself in virtual environments to practice your language skills. Available now for all Pro members.',
        time: '1 week ago'
    }
];

export default function MessagePage() {
  const [isLoading, setIsLoading] = React.useState(true);
  const [announcements, setAnnouncements] = React.useState<Announcement[]>([]);
  
  React.useEffect(() => {
    // Check local storage for announcements sent by instructors
    const storedAnnouncements = localStorage.getItem('announcements');
    const existingAnnouncements = storedAnnouncements ? JSON.parse(storedAnnouncements) : [];
    const allAnnouncements = [...generateDummyAnnouncements(), ...existingAnnouncements];
    
    // Use a Set to ensure unique announcements by ID
    const uniqueAnnouncements = Array.from(new Set(allAnnouncements.map(a => a.id)))
      .map(id => allAnnouncements.find(a => a.id === id));

    setAnnouncements(uniqueAnnouncements as Announcement[]);
    setIsLoading(false);

    // Optional: Listen for storage changes to update in real-time across tabs
    const handleStorageChange = () => {
        const updatedStoredAnnouncements = localStorage.getItem('announcements');
        const updatedAnnouncements = updatedStoredAnnouncements ? JSON.parse(updatedStoredAnnouncements) : [];
        setAnnouncements(prev => {
            const combined = [...generateDummyAnnouncements(), ...updatedAnnouncements];
            const unique = Array.from(new Set(combined.map(a => a.id)))
                .map(id => combined.find(a => a.id === id));
            return unique as Announcement[];
        });
    };

    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);

  }, []);

  const renderAnnouncementSkeletons = () => {
    return Array.from({length: 2}).map((_, i) => (
        <div key={i} className="flex items-start gap-4 rounded-lg border p-4">
            <Skeleton className="h-10 w-10 rounded-lg" />
            <div className="flex-1 space-y-2">
                <Skeleton className="h-5 w-1/2" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-3/4" />
                <Skeleton className="mt-2 h-3 w-20" />
            </div>
        </div>
    ));
  }

  return (
    <div className="flex flex-1 flex-col bg-muted/40">
      <main className="flex flex-1 flex-col p-4 sm:px-6 md:p-8">
        <div className="mx-auto grid w-full max-w-screen-xl flex-1 grid-cols-1">
          <Tabs defaultValue="inbox" className="flex h-full flex-col">
            <div className="mb-6 flex items-center justify-between">
                <TabsList>
                    <TabsTrigger value="inbox">Inbox</TabsTrigger>
                    <TabsTrigger value="announcements">Announcements</TabsTrigger>
                </TabsList>
                 <Dialog>
                    <DialogTrigger asChild><Button><PenSquare className="mr-2 h-5 w-5" />Compose</Button></DialogTrigger>
                    <DialogContent>
                        <DialogHeader><DialogTitle>Compose New Message</DialogTitle><DialogDescription>Send a message to an instructor or peer.</DialogDescription></DialogHeader>
                        <div className="grid gap-4 py-4">
                            <div className="grid grid-cols-4 items-center gap-4"><Label htmlFor="recipient" className="text-right">Recipient</Label><Input id="recipient" placeholder="Search for a user..." className="col-span-3" /></div>
                            <div className="grid grid-cols-4 items-center gap-4"><Label htmlFor="subject" className="text-right">Subject</Label><Input id="subject" placeholder="Enter message subject" className="col-span-3" /></div>
                            <div className="grid grid-cols-1 items-center gap-2"><Label htmlFor="message-body" className="">Message</Label><Textarea id="message-body" placeholder="Type your message here." className="min-h-32" /></div>
                        </div>
                        <DialogFooter><Button type="submit">Send Message</Button></DialogFooter>
                    </DialogContent>
                </Dialog>
            </div>
            <TabsContent value="inbox" className="flex-1 overflow-hidden">
                <ChatWindow />
            </TabsContent>
            <TabsContent value="announcements">
                <Card className="rounded-2xl shadow-sm">
                    <CardHeader><CardTitle>Announcements</CardTitle></CardHeader>
                    <CardContent className="space-y-4">
                        {isLoading ? renderAnnouncementSkeletons() : announcements.map((announcement) => (
                           <div key={announcement.id} className="flex items-start gap-4 rounded-lg border p-4">
                                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10"><Bell className="h-6 w-6 text-primary" /></div>
                                <div className="flex-1">
                                    <p className="font-semibold">{announcement.title}</p>
                                    <p className="text-sm text-muted-foreground">{announcement.content}</p>
                                    <p className="mt-2 text-xs text-muted-foreground">{announcement.time}</p>
                                </div>
                           </div>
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
