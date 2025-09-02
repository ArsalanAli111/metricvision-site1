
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
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { DollarSign, Users, BookOpen, Download, Banknote } from 'lucide-react';
import Image from 'next/image';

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

interface Earning {
    courseId: string;
    courseName: string;
    courseImage: string;
    students: number;
    price: number;
    commissionRate: number;
    netEarnings: number;
}

const generateDummyEarnings = (): Earning[] => {
    const courses = [
        { id: 'course_1', name: 'Advanced Spanish', image: 'https://picsum.photos/seed/course1/150/100', price: 50, students: 45 },
        { id: 'course_6', name: 'Intro to Spanish Culture', image: 'https://picsum.photos/seed/course6/150/100', price: 30, students: 82 },
        { id: 'course_11', name: 'Conversational Spanish', image: 'https://picsum.photos/seed/course11/150/100', price: 45, students: 61 },
    ];
    const commissionRate = 0.20; // 20%
    return courses.map(course => ({
        courseId: course.id,
        courseName: course.name,
        courseImage: course.image,
        students: course.students,
        price: course.price,
        commissionRate,
        netEarnings: course.students * course.price * (1 - commissionRate)
    }));
}


export default function InstructorSettingsPage() {
  const { toast } = useToast();
  const { theme, setTheme } = useTheme();
  const [isLoading, setIsLoading] = React.useState(true);
  const [settings, setSettings] = React.useState<SettingsData | null>(null);
  const [earnings, setEarnings] = React.useState<Earning[]>([]);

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
      setEarnings(generateDummyEarnings());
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

  const totalEarnings = earnings.reduce((acc, earning) => acc + earning.netEarnings, 0);
  const totalStudents = earnings.reduce((acc, earning) => acc + earning.students, 0);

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
             <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="notifications">Notifications</TabsTrigger>
                <TabsTrigger value="appearance">Appearance</TabsTrigger>
                <TabsTrigger value="earnings">Earnings</TabsTrigger>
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
            <TabsContent value="earnings">
                <div className="grid gap-6 mt-6">
                    <div className="grid gap-4 md:grid-cols-3">
                        <Card>
                            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2"><CardTitle className="text-sm font-medium">Total Revenue</CardTitle><DollarSign className="h-4 w-4 text-muted-foreground" /></CardHeader>
                            <CardContent><div className="text-2xl font-bold">${totalEarnings.toFixed(2)}</div><p className="text-xs text-muted-foreground">From {earnings.length} courses</p></CardContent>
                        </Card>
                         <Card>
                            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2"><CardTitle className="text-sm font-medium">Total Students</CardTitle><Users className="h-4 w-4 text-muted-foreground" /></CardHeader>
                            <CardContent><div className="text-2xl font-bold">+{totalStudents}</div><p className="text-xs text-muted-foreground">Across all courses</p></CardContent>
                        </Card>
                        <Card>
                            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2"><CardTitle className="text-sm font-medium">Courses Sold</CardTitle><BookOpen className="h-4 w-4 text-muted-foreground" /></CardHeader>
                            <CardContent><div className="text-2xl font-bold">{earnings.length}</div><p className="text-xs text-muted-foreground">Number of unique courses sold</p></CardContent>
                        </Card>
                    </div>
                    <Card>
                        <CardHeader>
                            <CardTitle>Payouts</CardTitle>
                            <CardDescription>Manage your balance and withdrawals.</CardDescription>
                        </CardHeader>
                        <CardContent className="grid gap-6 md:grid-cols-2">
                             <div className="flex flex-col justify-between rounded-lg border p-6">
                                <div>
                                    <p className="text-sm font-medium text-muted-foreground">Available Balance</p>
                                    <p className="text-4xl font-bold">${totalEarnings.toFixed(2)}</p>
                                </div>
                                <Button className="mt-4 w-full">Request Payout</Button>
                            </div>
                             <div className="rounded-lg border p-6">
                                <h4 className="font-semibold mb-4">Payout Method</h4>
                                <div className="flex items-center justify-between rounded-md bg-muted p-4">
                                     <div className="flex items-center gap-3">
                                        <Banknote className="h-6 w-6 text-muted-foreground" />
                                        <div>
                                            <p className="font-medium">Bank Account</p>
                                            <p className="text-sm text-muted-foreground">**** **** **** 1234</p>
                                        </div>
                                     </div>
                                     <Button variant="outline" size="sm">Manage</Button>
                                </div>
                                <p className="text-center text-sm text-muted-foreground mt-4">or <a href="#" className="underline">Connect with Stripe</a></p>
                            </div>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between">
                            <div>
                                <CardTitle>Earnings by Course</CardTitle>
                                <CardDescription>A detailed breakdown of your revenue.</CardDescription>
                            </div>
                            <Button variant="outline"><Download className="mr-2 h-4 w-4" /> Export</Button>
                        </CardHeader>
                        <CardContent>
                             <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>Course</TableHead>
                                        <TableHead className="text-center">Students</TableHead>
                                        <TableHead className="text-center">Price</TableHead>
                                        <TableHead className="text-center">Commission</TableHead>
                                        <TableHead className="text-right">Net Earnings</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {isLoading ? (
                                        Array.from({length: 3}).map((_, i) => (
                                        <TableRow key={i}>
                                            <TableCell><div className="flex items-center gap-3"><Skeleton className="h-10 w-16 rounded-md" /><Skeleton className="h-5 w-32" /></div></TableCell>
                                            <TableCell className="text-center"><Skeleton className="h-5 w-10 mx-auto" /></TableCell>
                                            <TableCell className="text-center"><Skeleton className="h-5 w-10 mx-auto" /></TableCell>
                                            <TableCell className="text-center"><Skeleton className="h-5 w-10 mx-auto" /></TableCell>
                                            <TableCell className="text-right"><Skeleton className="h-5 w-16 ml-auto" /></TableCell>
                                        </TableRow>
                                        ))
                                    ) : earnings.map((earning) => (
                                        <TableRow key={earning.courseId}>
                                            <TableCell>
                                                <div className="flex items-center gap-3">
                                                    <Image src={earning.courseImage} alt={earning.courseName} width={64} height={42} className="rounded-md object-cover"/>
                                                    <span className="font-medium">{earning.courseName}</span>
                                                </div>
                                            </TableCell>
                                            <TableCell className="text-center">{earning.students}</TableCell>
                                            <TableCell className="text-center">${earning.price.toFixed(2)}</TableCell>
                                            <TableCell className="text-center">{earning.commissionRate * 100}%</TableCell>
                                            <TableCell className="text-right font-semibold">${earning.netEarnings.toFixed(2)}</TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        </CardContent>
                    </Card>
                </div>
            </TabsContent>
          </Tabs>
        </div>
      </main>
    </div>
  );
}
