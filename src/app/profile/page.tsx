
'use client';

import * as React from 'react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useToast } from '@/hooks/use-toast';
import { Skeleton } from '@/components/ui/skeleton';
import type { Subscription } from '@/types';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { ChevronDown, CreditCard, Download } from 'lucide-react';
import Image from 'next/image';
import { format } from 'date-fns';

interface ProfileData {
  firstName: string;
  lastName: string;
  email: string;
  avatar: string;
}

const generateDummySubscriptions = (): Subscription[] => ([
    { id: 'sub_1', courseId: 'course_1', courseName: 'Advanced Spanish', courseImage: 'https://picsum.photos/seed/course1/150/100', status: 'active', startDate: '2024-10-21', endDate: '2025-01-21', paymentId: 'txn_123abc', amount: '5000 PKR', paymentMethod: 'Stripe' },
    { id: 'sub_2', courseId: 'course_7', courseName: 'Beginner French', courseImage: 'https://picsum.photos/seed/course7/150/100', status: 'active', startDate: '2024-09-15', endDate: '2024-12-15', paymentId: 'txn_456def', amount: '4500 PKR', paymentMethod: 'JazzCash' },
    { id: 'sub_3', courseId: 'course_12', courseName: 'Intermediate German', courseImage: 'https://picsum.photos/seed/course12/150/100', status: 'expired', startDate: '2024-06-12', endDate: '2024-09-12', paymentId: 'txn_789ghi', amount: '4800 PKR', paymentMethod: 'EasyPaisa' },
]);


export default function ProfilePage() {
  const { toast } = useToast();
  const [isLoading, setIsLoading] = React.useState(true);
  const [profile, setProfile] = React.useState<ProfileData | null>(null);
  const [subscriptions, setSubscriptions] = React.useState<Subscription[]>([]);

  React.useEffect(() => {
    // Simulate fetching profile data
    const timer = setTimeout(() => {
      setProfile({
        firstName: 'Olivia',
        lastName: 'Martin',
        email: 'olivia.martin@example.com',
        avatar: 'https://i.pravatar.cc/150?u=a042581f4e29026704d',
      });
      setSubscriptions(generateDummySubscriptions());
      setIsLoading(false);
    }, 1000);
    return () => clearTimeout(timer);
  }, []);
  
  const handleSaveChanges = () => {
    toast({
        title: "Profile Updated",
        description: "Your changes have been saved successfully.",
    });
  }
  
  const handleUpdatePassword = () => {
      toast({
        title: "Password Updated",
        description: "Your password has been changed successfully.",
    });
  }

  const renderAccountSkeleton = () => (
    <Card className="rounded-2xl shadow-sm">
      <CardHeader>
        <CardTitle>Account Information</CardTitle>
        <CardDescription>Update your personal details here.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="flex items-center gap-4">
          <Skeleton className="h-20 w-20 rounded-full" />
          <div className="space-y-2">
            <Skeleton className="h-10 w-28" />
            <Skeleton className="h-4 w-40" />
          </div>
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="space-y-2"><Skeleton className="h-4 w-16" /><Skeleton className="h-10 w-full" /></div>
          <div className="space-y-2"><Skeleton className="h-4 w-16" /><Skeleton className="h-10 w-full" /></div>
        </div>
        <div className="space-y-2"><Skeleton className="h-4 w-12" /><Skeleton className="h-10 w-full" /></div>
        <Skeleton className="h-10 w-32" />
      </CardContent>
    </Card>
  )

  const renderSubscriptionSkeletons = () => (
    Array.from({ length: 3 }).map((_, i) => (
      <TableRow key={`sub-skel-${i}`}>
        <TableCell><Skeleton className="h-5 w-5" /></TableCell>
        <TableCell><div className="flex items-center gap-3"><Skeleton className="h-10 w-16 rounded-md" /><Skeleton className="h-5 w-32" /></div></TableCell>
        <TableCell><Skeleton className="h-6 w-20 rounded-full" /></TableCell>
        <TableCell><Skeleton className="h-5 w-24" /></TableCell>
        <TableCell><Skeleton className="h-9 w-24" /></TableCell>
      </TableRow>
    ))
  );

  return (
    <div className="flex min-h-screen w-full flex-col bg-background">
      <main className="flex-1 p-4 sm:px-6 md:gap-8 md:p-8">
        <div className="mx-auto w-full max-w-screen-lg">
          <div className="mb-8">
            <h1 className="text-3xl font-bold tracking-tight">My Profile</h1>
            <p className="text-lg text-muted-foreground">Manage your profile and account settings.</p>
          </div>

          <Tabs defaultValue="account" className="w-full">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="account">Account</TabsTrigger>
              <TabsTrigger value="password">Password</TabsTrigger>
              <TabsTrigger value="subscriptions">My Subscriptions</TabsTrigger>
            </TabsList>
            <TabsContent value="account">
              {isLoading || !profile ? renderAccountSkeleton() : (
                <Card className="rounded-2xl shadow-sm">
                  <CardHeader>
                    <CardTitle>Account Information</CardTitle>
                    <CardDescription>Update your personal details here.</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="flex items-center gap-4">
                      <Avatar className="h-20 w-20"><AvatarImage src={profile.avatar} /><AvatarFallback>{profile.firstName.charAt(0)}{profile.lastName.charAt(0)}</AvatarFallback></Avatar>
                      <div className="space-y-2"><Button>Change Photo</Button><p className="text-sm text-muted-foreground">JPG, GIF or PNG. 1MB max.</p></div>
                    </div>
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div className="space-y-2"><Label htmlFor="firstName">First Name</Label><Input id="firstName" defaultValue={profile.firstName} /></div>
                      <div className="space-y-2"><Label htmlFor="lastName">Last Name</Label><Input id="lastName" defaultValue={profile.lastName} /></div>
                    </div>
                    <div className="space-y-2"><Label htmlFor="email">Email</Label><Input id="email" type="email" defaultValue={profile.email} /></div>
                    <Button onClick={handleSaveChanges}>Save Changes</Button>
                  </CardContent>
                </Card>
              )}
            </TabsContent>
            <TabsContent value="password">
              <Card className="rounded-2xl shadow-sm">
                <CardHeader>
                  <CardTitle>Change Password</CardTitle>
                  <CardDescription>Choose a new password for your account.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2"><Label htmlFor="currentPassword">Current Password</Label><Input id="currentPassword" type="password" /></div>
                  <div className="space-y-2"><Label htmlFor="newPassword">New Password</Label><Input id="newPassword" type="password" /></div>
                  <div className="space-y-2"><Label htmlFor="confirmPassword">Confirm New Password</Label><Input id="confirmPassword" type="password" /></div>
                  <Button onClick={handleUpdatePassword}>Update Password</Button>
                </CardContent>
              </Card>
            </TabsContent>
             <TabsContent value="subscriptions">
                <Card className="rounded-2xl shadow-sm">
                    <CardHeader>
                        <CardTitle>Subscription Management</CardTitle>
                        <CardDescription>View and manage your course subscriptions.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead className="w-12"></TableHead>
                                    <TableHead>Course</TableHead>
                                    <TableHead>Status</TableHead>
                                    <TableHead>Expires On</TableHead>
                                    <TableHead className="text-right">Actions</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {isLoading ? renderSubscriptionSkeletons() : (
                                    subscriptions.map((sub) => (
                                        <Collapsible asChild key={sub.id}>
                                            <>
                                                <TableRow className="group">
                                                    <TableCell>
                                                        <CollapsibleTrigger asChild>
                                                            <Button variant="ghost" size="icon">
                                                                <ChevronDown className="h-5 w-5 transition-transform group-data-[state=open]:rotate-180" />
                                                            </Button>
                                                        </CollapsibleTrigger>
                                                    </TableCell>
                                                    <TableCell>
                                                        <div className="flex items-center gap-3">
                                                            <Image src={sub.courseImage} alt={sub.courseName} width={64} height={42} className="rounded-md object-cover" />
                                                            <span className="font-semibold">{sub.courseName}</span>
                                                        </div>
                                                    </TableCell>
                                                    <TableCell>
                                                        <Badge variant={sub.status === 'active' ? 'default' : 'secondary'}>{sub.status}</Badge>
                                                    </TableCell>
                                                    <TableCell>
                                                        {sub.status === 'active' ? format(new Date(sub.endDate), 'PPP') : 'N/A'}
                                                    </TableCell>
                                                    <TableCell className="text-right">
                                                        <Button variant="outline">
                                                            <CreditCard className="mr-2 h-4 w-4" />
                                                            Manage
                                                        </Button>
                                                    </TableCell>
                                                </TableRow>
                                                <CollapsibleContent asChild>
                                                    <TableRow>
                                                        <TableCell colSpan={5} className="p-0">
                                                            <div className="bg-muted/50 p-6">
                                                                <h4 className="font-semibold mb-4">Subscription Details</h4>
                                                                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                                                                    <div>
                                                                        <p className="text-muted-foreground">Start Date</p>
                                                                        <p className="font-medium">{format(new Date(sub.startDate), 'PPP')}</p>
                                                                    </div>
                                                                     <div>
                                                                        <p className="text-muted-foreground">End Date</p>
                                                                        <p className="font-medium">{format(new Date(sub.endDate), 'PPP')}</p>
                                                                    </div>
                                                                     <div>
                                                                        <p className="text-muted-foreground">Amount Paid</p>
                                                                        <p className="font-medium">{sub.amount}</p>
                                                                    </div>
                                                                     <div>
                                                                        <p className="text-muted-foreground">Payment Method</p>
                                                                        <p className="font-medium">{sub.paymentMethod}</p>
                                                                    </div>
                                                                     <div className="col-span-2">
                                                                        <p className="text-muted-foreground">Transaction ID</p>
                                                                        <p className="font-mono text-xs">{sub.paymentId || 'N/A'}</p>
                                                                    </div>
                                                                    <div className="col-span-2 text-right">
                                                                        <Button variant="outline" size="sm"><Download className="mr-2 h-4 w-4" />Invoice</Button>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        </TableCell>
                                                    </TableRow>
                                                </CollapsibleContent>
                                            </>
                                        </Collapsible>
                                    ))
                                )}
                            </TableBody>
                        </Table>
                    </CardContent>
                </Card>
             </TabsContent>
          </Tabs>
        </div>
      </main>
    </div>
  );
}
