
'use client';

import * as React from 'react';
import { Header } from '@/components/layout/header';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { useToast } from '@/hooks/use-toast';
import { Skeleton } from '@/components/ui/skeleton';
import { useTheme } from 'next-themes';

interface SettingsData {
  notifications: {
    email: boolean;
    push: boolean;
    lessonReminders: boolean;
    newMessages: boolean;
    courseUpdates: boolean;
  };
  appearance: {
    language: 'en' | 'es' | 'fr';
  };
}

export default function SettingsPage() {
  const { toast } = useToast();
  const { theme, setTheme } = useTheme();
  const [isLoading, setIsLoading] = React.useState(true);
  const [settings, setSettings] = React.useState<SettingsData | null>(null);

  React.useEffect(() => {
    // Simulate fetching settings
    const timer = setTimeout(() => {
      setSettings({
        notifications: {
          email: true,
          push: false,
          lessonReminders: true,
          newMessages: true,
          courseUpdates: false,
        },
        appearance: {
          language: 'en',
        },
      });
      setIsLoading(false);
    }, 1000);
    return () => clearTimeout(timer);
  }, []);

  const handleSave = () => {
    // In a real app, you would send the updated settings to your API
    console.log('Saving settings:', settings);
    toast({
      title: 'Preferences Saved',
      description: 'Your settings have been updated successfully.',
    });
  };

  const renderSkeletons = () => (
    <>
      <Card className="rounded-2xl shadow-sm">
        <CardHeader>
          <CardTitle>Notifications</CardTitle>
          <CardDescription>Manage how you receive notifications.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <Skeleton className="h-20 w-full" />
          <Skeleton className="h-20 w-full" />
          <div className="space-y-4">
            <Skeleton className="h-5 w-24" />
            <Skeleton className="h-6 w-40" />
            <Skeleton className="h-6 w-32" />
            <Skeleton className="h-6 w-36" />
          </div>
        </CardContent>
        <CardFooter><Skeleton className="h-10 w-36" /></CardFooter>
      </Card>
      <Card className="rounded-2xl shadow-sm">
        <CardHeader>
          <CardTitle>Appearance</CardTitle>
          <CardDescription>Customize the look and feel of the application.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2"><Skeleton className="h-4 w-12" /><Skeleton className="h-10 w-full" /></div>
          <div className="space-y-2"><Skeleton className="h-4 w-20" /><Skeleton className="h-10 w-full" /></div>
        </CardContent>
        <CardFooter><Skeleton className="h-10 w-36" /></CardFooter>
      </Card>
    </>
  );

  return (
    <div className="flex min-h-screen w-full flex-col bg-background">
      <Header />
      <main className="flex-1 p-4 sm:px-6 md:gap-8 md:p-8">
        <div className="mx-auto w-full max-w-screen-md">
          <div className="mb-8">
            <h1 className="text-3xl font-bold tracking-tight">Settings</h1>
            <p className="text-lg text-muted-foreground">Customize your application experience.</p>
          </div>
          <div className="grid gap-6">
            {isLoading || !settings ? renderSkeletons() : (
              <>
                <Card className="rounded-2xl shadow-sm">
                  <CardHeader><CardTitle>Notifications</CardTitle><CardDescription>Manage how you receive notifications.</CardDescription></CardHeader>
                  <CardContent className="space-y-6">
                    <div className="flex items-center justify-between space-x-2 rounded-lg border p-4">
                      <Label htmlFor="email-notifications" className="flex flex-col space-y-1"><span>Email Notifications</span><span className="text-sm font-normal text-muted-foreground">Receive updates and summaries in your inbox.</span></Label>
                      <Switch id="email-notifications" checked={settings.notifications.email} onCheckedChange={(c) => setSettings(s => s && {...s, notifications: {...s.notifications, email: c}})} />
                    </div>
                    <div className="flex items-center justify-between space-x-2 rounded-lg border p-4">
                      <Label htmlFor="push-notifications" className="flex flex-col space-y-1"><span>Push Notifications</span><span className="text-sm font-normal text-muted-foreground">Get real-time alerts on your devices.</span></Label>
                      <Switch id="push-notifications" checked={settings.notifications.push} onCheckedChange={(c) => setSettings(s => s && {...s, notifications: {...s.notifications, push: c}})} />
                    </div>
                    <div className="space-y-2">
                      <h4 className="font-semibold">Notification Types</h4>
                      <div className="grid gap-2 pl-2">
                        <div className="flex items-center space-x-3"><Checkbox id="lesson-reminders" checked={settings.notifications.lessonReminders} onCheckedChange={(c) => setSettings(s => s && {...s, notifications: {...s.notifications, lessonReminders: !!c}})} /><Label htmlFor="lesson-reminders">Lesson Reminders</Label></div>
                        <div className="flex items-center space-x-3"><Checkbox id="new-messages" checked={settings.notifications.newMessages} onCheckedChange={(c) => setSettings(s => s && {...s, notifications: {...s.notifications, newMessages: !!c}})} /><Label htmlFor="new-messages">New Messages</Label></div>
                        <div className="flex items-center space-x-3"><Checkbox id="course-updates" checked={settings.notifications.courseUpdates} onCheckedChange={(c) => setSettings(s => s && {...s, notifications: {...s.notifications, courseUpdates: !!c}})} /><Label htmlFor="course-updates">Course Updates</Label></div>
                      </div>
                    </div>
                  </CardContent>
                  <CardFooter><Button onClick={handleSave}>Save Preferences</Button></CardFooter>
                </Card>
                <Card className="rounded-2xl shadow-sm">
                  <CardHeader><CardTitle>Appearance</CardTitle><CardDescription>Customize the look and feel of the application.</CardDescription></CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="theme">Theme</Label>
                      <Select value={theme} onValueChange={setTheme}>
                        <SelectTrigger><SelectValue placeholder="Select theme" /></SelectTrigger>
                        <SelectContent>
                            <SelectItem value="light">Light</SelectItem>
                            <SelectItem value="dark">Dark</SelectItem>
                            <SelectItem value="system">System</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="language">Language</Label>
                      <Select value={settings.appearance.language} onValueChange={(v) => setSettings(s => s && {...s, appearance: {...s.appearance, language: v as any}})}>
                        <SelectTrigger><SelectValue placeholder="Select language" /></SelectTrigger>
                        <SelectContent><SelectItem value="en">English</SelectItem><SelectItem value="es">Español</SelectItem><SelectItem value="fr">Français</SelectItem></SelectContent>
                      </Select>
                    </div>
                  </CardContent>
                  <CardFooter><Button onClick={handleSave}>Save Preferences</Button></CardFooter>
                </Card>
              </>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
