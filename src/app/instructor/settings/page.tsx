
'use client';

import * as React from 'react';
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
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

interface SettingsData {
  notifications: {
    email: boolean;
    push: boolean;
    newEnrollments: boolean;
    studentMessages: boolean;
    assignmentSubmissions: boolean;
  };
  appearance: {
    language: 'en' | 'es' | 'fr';
  };
}

export default function InstructorSettingsPage() {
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
          push: true,
          newEnrollments: true,
          studentMessages: true,
          assignmentSubmissions: false,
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
    console.log('Saving instructor settings:', settings);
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
          <div className="space-y-4">
            <Skeleton className="h-5 w-24" />
            <Skeleton className="h-6 w-40" />
            <Skeleton className="h-6 w-32" />
            <Skeleton className="h-6 w-36" />
          </div>
        </CardContent>
        <CardFooter><Skeleton className="h-10 w-36" /></CardFooter>
      </Card>
    </>
  );

  return (
    <div className="flex min-h-screen w-full flex-col bg-muted/40">
      <main className="flex-1 p-4 sm:px-6 md:gap-8 md:p-8">
        <div className="mx-auto w-full max-w-screen-lg">
          <div className="mb-8">
            <h1 className="text-3xl font-bold tracking-tight">Settings</h1>
            <p className="text-lg text-muted-foreground">Customize your instructor dashboard experience.</p>
          </div>
          <Tabs defaultValue="notifications" className="w-full">
             <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="notifications">Notifications</TabsTrigger>
                <TabsTrigger value="appearance">Appearance</TabsTrigger>
            </TabsList>
            <TabsContent value="notifications">
                {isLoading || !settings ? (
                    <Card className="rounded-2xl shadow-sm mt-6">
                        <CardHeader>
                          <CardTitle>Notifications</CardTitle>
                          <CardDescription>Manage how you receive notifications.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-6">
                          <Skeleton className="h-20 w-full" />
                          <Skeleton className="h-20 w-full" />
                        </CardContent>
                    </Card>
                ) : (
                <Card className="rounded-2xl shadow-sm mt-6">
                  <CardHeader><CardTitle>Notifications</CardTitle><CardDescription>Manage how you receive notifications.</CardDescription></CardHeader>
                  <CardContent className="space-y-6">
                    <div className="flex items-center justify-between space-x-2 rounded-lg border p-4">
                      <Label htmlFor="email-notifications" className="flex flex-col space-y-1"><span>Email Notifications</span><span className="text-sm font-normal text-muted-foreground">Receive updates and summaries in your inbox.</span></Label>
                      <Switch id="email-notifications" checked={settings.notifications.email} onCheckedChange={(c) => setSettings(s => s && {...s, notifications: {...s.notifications, email: c}})} />
                    </div>
                    <div className="space-y-2">
                      <h4 className="font-semibold">Notification Types</h4>
                      <div className="grid gap-2 pl-2">
                        <div className="flex items-center space-x-3"><Checkbox id="new-enrollments" checked={settings.notifications.newEnrollments} onCheckedChange={(c) => setSettings(s => s && {...s, notifications: {...s.notifications, newEnrollments: !!c}})} /><Label htmlFor="new-enrollments">New Student Enrollments</Label></div>
                        <div className="flex items-center space-x-3"><Checkbox id="student-messages" checked={settings.notifications.studentMessages} onCheckedChange={(c) => setSettings(s => s && {...s, notifications: {...s.notifications, studentMessages: !!c}})} /><Label htmlFor="student-messages">New Student Messages</Label></div>
                        <div className="flex items-center space-x-3"><Checkbox id="assignment-submissions" checked={settings.notifications.assignmentSubmissions} onCheckedChange={(c) => setSettings(s => s && {...s, notifications: {...s.notifications, assignmentSubmissions: !!c}})} /><Label htmlFor="assignment-submissions">Assignment Submissions</Label></div>
                      </div>
                    </div>
                  </CardContent>
                  <CardFooter><Button onClick={handleSave}>Save Preferences</Button></CardFooter>
                </Card>
                )}
            </TabsContent>
            <TabsContent value="appearance">
                 {isLoading || !settings ? (
                     <Card className="rounded-2xl shadow-sm mt-6">
                        <CardHeader><CardTitle>Appearance</CardTitle><CardDescription>Customize the look and feel of the application.</CardDescription></CardHeader>
                        <CardContent className="space-y-4">
                          <div className="space-y-2"><Skeleton className="h-4 w-12" /><Skeleton className="h-10 w-full" /></div>
                          <div className="space-y-2"><Skeleton className="h-4 w-20" /><Skeleton className="h-10 w-full" /></div>
                        </CardContent>
                     </Card>
                 ) : (
                <Card className="rounded-2xl shadow-sm mt-6">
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
                 )}
            </TabsContent>
          </Tabs>
        </div>
      </main>
    </div>
  );
}
