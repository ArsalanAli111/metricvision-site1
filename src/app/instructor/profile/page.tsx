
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
import { Textarea } from '@/components/ui/textarea';

interface ProfileData {
  firstName: string;
  lastName: string;
  email: string;
  avatar: string;
  bio: string;
}

export default function InstructorProfilePage() {
  const { toast } = useToast();
  const [isLoading, setIsLoading] = React.useState(true);
  const [profile, setProfile] = React.useState<ProfileData | null>(null);

  React.useEffect(() => {
    // Simulate fetching profile data
    const timer = setTimeout(() => {
      setProfile({
        firstName: 'Maria',
        lastName: 'Garcia',
        email: 'instructor1@example.com',
        avatar: 'https://picsum.photos/id/1027/100/100',
        bio: 'Passionate language instructor with over 10 years of experience in teaching Spanish and developing engaging curricula. Specializes in advanced grammar and conversational fluency.',
      });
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

  return (
    <div className="flex min-h-screen w-full flex-col bg-muted/40">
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
                    <CardTitle>Public Profile</CardTitle>
                    <CardDescription>This information will be displayed to students.</CardDescription>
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
                    <div className="space-y-2"><Label htmlFor="email">Email Address</Label><Input id="email" type="email" defaultValue={profile.email} /></div>
                    <div className="space-y-2"><Label htmlFor="bio">Biography</Label><Textarea id="bio" defaultValue={profile.bio} className="min-h-24" /></div>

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
