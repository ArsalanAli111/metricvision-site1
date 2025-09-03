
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
import type { Subscription, User } from '@/types';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { ChevronDown, ChevronsUpDown } from 'lucide-react';
import Image from 'next/image';
import { format, addDays } from 'date-fns';
import { useAuth } from '@/context/auth-context';

const generateDummyProfileData = (studentId: string): ProfileData => {
  const user: User = {
    id: studentId,
    email: studentId,
    name: 'Olivia Martin', // Hardcoded for prototype
    avatar: 'https://i.pravatar.cc/150?u=a042581f4e29026704d',
    role: 'Student',
    status: 'Active',
    lastLogin: new Date().toISOString()
  };

  const subscriptions: Subscription[] = [
    { id: 'sub_1', studentId: studentId, courseId: 'course_1', instructorId: 'instructor1@example.com', courseName: 'Advanced Spanish', courseImage: 'https://picsum.photos/seed/course1/150/100', status: 'active', startDate: format(new Date(), 'yyyy-MM-dd'), endDate: format(addDays(new Date(), 90), 'yyyy-MM-dd'), paymentId: 'txn_123', amount: 50, paymentMethod: 'Stripe' },
    { id: 'sub_2', studentId: studentId, courseId: 'course_2', instructorId: 'instructor2@example.com', courseName: 'Beginner French', courseImage: 'https://picsum.photos/seed/course2/150/100', status: 'active', startDate: format(new Date(), 'yyyy-MM-dd'), endDate: format(addDays(new Date(), 90), 'yyyy-MM-dd'), paymentId: 'txn_456', amount: 40, paymentMethod: 'Stripe' },
  ];

  return { user, subscriptions };
};


interface ProfileData {
  user: User;
  subscriptions: Subscription[];
}

export default function ProfilePage() {
  const { toast } = useToast();
  const { user: authUser } = useAuth();
  const [isLoading, setIsLoading] = React.useState(true);
  const [profileData, setProfileData] = React.useState<ProfileData | null>(null);

  React.useEffect(() => {
    if (!authUser) return;

    const fetchProfileData = async () => {
        setIsLoading(true);
        try {
            // In a real app, you would fetch this from Firestore
            // const data = await getStudentProfileData(authUser.email);
            const data = generateDummyProfileData(authUser.email);
            setProfileData(data);
        } catch (error) {
            console.error("Failed to fetch profile data:", error);
            toast({
                title: "Error",
                description: "Could not load your profile data.",
                variant: "destructive"
            });
        } finally {
            setIsLoading(false);
        }
    };

    fetchProfileData();
  }, [authUser, toast]);

  const handleSubscriptionAction = async (subId: string, currentStatus: 'active' | 'expired' | 'cancelled') => {
      const action = currentStatus === 'active' ? 'cancel' : 'renew';
      
      const originalSubscriptions = profileData?.subscriptions || [];

      // Optimistically update UI
      setProfileData(prev => {
          if (!prev) return null;
          return {
              ...prev,
              subscriptions: prev.subscriptions.map(s => 
                  s.id === subId ? { ...s, status: action === 'cancel' ? 'cancelled' : 'active' } : s
              )
          };
      });

      try {
          // Simulate API call
          await new Promise(res => setTimeout(res, 500));
          // if (action === 'cancel') {
          //     await cancelSubscription(subId);
          // } else {
          //     await renewSubscription(subId);
          // }
          toast({
              title: `Subscription ${action === 'cancel' ? 'Cancelled' : 'Renewed'}`,
              description: `Your subscription has been successfully updated.`,
          });
      } catch (error) {
          console.error(`Failed to ${action} subscription:`, error);
          toast({
              title: "Update Failed",
              description: "There was an error updating your subscription. Please try again.",
              variant: 'destructive'
          });
          // Revert optimistic update on error
          setProfileData(prev => prev && { ...prev, subscriptions: originalSubscriptions });
      }
  };

  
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
              {isLoading || !profileData ? renderAccountSkeleton() : (
                <Card className="rounded-2xl shadow-sm">
                  <CardHeader>
                    <CardTitle>Account Information</CardTitle>
                    <CardDescription>Update your personal details here.</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="flex items-center gap-4">
                      <Avatar className="h-20 w-20"><AvatarImage src={profileData.user.avatar} /><AvatarFallback>{profileData.user.name.charAt(0)}</AvatarFallback></Avatar>
                      <div className="space-y-2"><Button>Change Photo</Button><p className="text-sm text-muted-foreground">JPG, GIF or PNG. 1MB max.</p></div>
                    </div>
                    <div className="space-y-2"><Label htmlFor="name">Full Name</Label><Input id="name" defaultValue={profileData.user.name} /></div>
                    <div className="space-y-2"><Label htmlFor="email">Email Address</Label><Input id="email" type="email" defaultValue={profileData.user.email} /></div>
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
                        <CardTitle>My Subscriptions</CardTitle>
                        <CardDescription>View your active and past course subscriptions.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="rounded-lg border">
                          <Table>
                              <TableHeader>
                                  <TableRow>
                                      <TableHead className="w-[50px]"><ChevronsUpDown className="h-4 w-4" /></TableHead>
                                      <TableHead>Course</TableHead>
                                      <TableHead>Status</TableHead>
                                      <TableHead>Expires On</TableHead>
                                      <TableHead className="text-right">Action</TableHead>
                                  </TableRow>
                              </TableHeader>
                              <TableBody>
                                {isLoading || !profileData ? renderSubscriptionSkeletons() : (
                                  profileData.subscriptions.map((sub) => (
                                    <Collapsible asChild key={sub.id}>
                                      <>
                                        <TableRow className="group">
                                          <TableCell>
                                            <CollapsibleTrigger asChild>
                                              <Button
                                                variant="ghost"
                                                size="icon"
                                                className="group-data-[state=open]:rotate-180"
                                              >
                                                <ChevronDown className="h-5 w-5" />
                                              </Button>
                                            </CollapsibleTrigger>
                                          </TableCell>
                                          <TableCell>
                                            <div className="flex items-center gap-3">
                                              <Image
                                                src={sub.courseImage}
                                                alt={sub.courseName}
                                                width={64}
                                                height={42}
                                                className="rounded-md object-cover"
                                              />
                                              <span className="font-medium">{sub.courseName}</span>
                                            </div>
                                          </TableCell>
                                          <TableCell>
                                            <Badge variant={sub.status === 'active' ? 'default' : 'secondary'}>
                                              {sub.status}
                                            </Badge>
                                          </TableCell>
                                          <TableCell>{format(new Date(sub.endDate), 'PPP')}</TableCell>
                                          <TableCell className="text-right">
                                                <Button
                                                    variant={sub.status === 'active' ? 'destructive' : 'default'}
                                                    size="sm"
                                                    onClick={() => handleSubscriptionAction(sub.id, sub.status)}
                                                >
                                                    {sub.status === 'active' ? 'Cancel' : 'Renew'}
                                                </Button>
                                          </TableCell>
                                        </TableRow>
                                        <CollapsibleContent asChild>
                                          <TableRow>
                                            <TableCell colSpan={5} className="p-0">
                                              <div className="bg-muted/50 p-4">
                                                <h4 className="font-semibold mb-2">Subscription Details</h4>
                                                <div className="grid grid-cols-2 md:grid-cols-4 gap-2 text-sm">
                                                  <div><p className="text-muted-foreground">Start Date</p><p>{format(new Date(sub.startDate), 'PPP')}</p></div>
                                                  <div><p className="text-muted-foreground">End Date</p><p>{format(new Date(sub.endDate), 'PPP')}</p></div>
                                                  <div><p className="text-muted-foreground">Payment ID</p><p>{sub.paymentId}</p></div>
                                                  <div><p className="text-muted-foreground">Payment Method</p><p>{sub.paymentMethod}</p></div>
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
                        </div>
                    </CardContent>
                </Card>
            </TabsContent>
          </Tabs>
        </div>
      </main>
    </div>
  );
}
