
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
    { id: 'sub_2', courseId: 'course_7', courseName: 'Beginner French', courseImage: 'https://picsum.photos/seed/course7/150/100', status: 'active', startDate: '2024-09-15', endDate: '2024-12-15', paymentId: 'txn_456def', amount: 'JazzCash' },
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
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="account">Account</TabsTrigger>
              <TabsTrigger value="password">Password</TabsTrigger>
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
          </Tabs>
        </div>
      </main>
    </div>
  );
}
