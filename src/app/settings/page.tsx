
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
import { Badge } from '@/components/ui/badge';
import { CreditCard, MoreVertical } from 'lucide-react';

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

interface PaymentHistoryItem {
    id: string;
    courseName: string;
    amount: string;
    status: 'Success' | 'Pending' | 'Failed';
    date: string;
    transactionId: string;
    paymentMethod: 'JazzCash' | 'EasyPaisa' | 'Stripe';
    reference: string;
}

const generateDummyPayments = (): PaymentHistoryItem[] => ([
    { id: '1', courseName: 'Advanced Spanish', amount: '5000 PKR', status: 'Success', date: '2024-10-21', transactionId: 'txn_123abc', paymentMethod: 'Stripe', reference: 'ch_123abc' },
    { id: '2', courseName: 'Beginner French', amount: '4500 PKR', status: 'Success', date: '2024-09-15', transactionId: 'txn_456def', paymentMethod: 'JazzCash', reference: 'jj_456def' },
    { id: '3', courseName: 'Intermediate German', amount: '4800 PKR', status: 'Failed', date: '2024-09-12', transactionId: 'txn_789ghi', paymentMethod: 'EasyPaisa', reference: 'ep_789ghi' },
]);


export default function SettingsPage() {
  const { toast } = useToast();
  const { theme, setTheme } = useTheme();
  const [isLoading, setIsLoading] = React.useState(true);
  const [settings, setSettings] = React.useState<SettingsData | null>(null);
  const [paymentHistory, setPaymentHistory] = React.useState<PaymentHistoryItem[]>([]);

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
      setPaymentHistory(generateDummyPayments());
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
      <main className="flex-1 p-4 sm:px-6 md:gap-8 md:p-8">
        <div className="mx-auto w-full max-w-screen-lg">
          <div className="mb-8">
            <h1 className="text-3xl font-bold tracking-tight">Settings</h1>
            <p className="text-lg text-muted-foreground">Customize your application experience.</p>
          </div>
          <Tabs defaultValue="notifications" className="w-full">
             <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="notifications">Notifications</TabsTrigger>
                <TabsTrigger value="appearance">Appearance</TabsTrigger>
                <TabsTrigger value="billing">Billing</TabsTrigger>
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
            <TabsContent value="billing">
                <div className="grid gap-6 mt-6">
                    <Card>
                        <CardHeader>
                            <CardTitle>Payment Method</CardTitle>
                            <CardDescription>Manage your saved payment information.</CardDescription>
                        </CardHeader>
                        <CardContent>
                             <div className="flex items-center justify-between rounded-lg border p-4">
                                <div className="flex items-center gap-4">
                                    <CreditCard className="h-8 w-8 text-muted-foreground" />
                                    <div>
                                        <p className="font-semibold">Visa ending in 4242</p>
                                        <p className="text-sm text-muted-foreground">Expires 12/2026</p>
                                    </div>
                                </div>
                                <Button variant="outline">Update</Button>
                            </div>
                        </CardContent>
                    </Card>
                     <Card>
                        <CardHeader>
                            <CardTitle>Payment History</CardTitle>
                            <CardDescription>A record of your transactions.</CardDescription>
                        </CardHeader>
                        <CardContent>
                             <Table>
                                <TableHeader>
                                    <TableRow>
                                    <TableHead>Course</TableHead>
                                    <TableHead>Amount</TableHead>
                                    <TableHead>Status</TableHead>
                                    <TableHead>Date</TableHead>
                                    <TableHead>
                                        <span className="sr-only">Actions</span>
                                    </TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {paymentHistory.map((item) => (
                                        <TableRow key={item.id}>
                                            <TableCell className="font-medium">{item.courseName}</TableCell>
                                            <TableCell>{item.amount}</TableCell>
                                            <TableCell>
                                                <Badge variant={item.status === 'Success' ? 'default' : item.status === 'Failed' ? 'destructive' : 'secondary'}>{item.status}</Badge>
                                            </TableCell>
                                            <TableCell>{item.date}</TableCell>
                                            <TableCell><Button variant="ghost" size="icon"><MoreVertical className="h-4 w-4" /></Button></TableCell>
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

    