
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
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import { ChevronDown, ChevronsRight } from 'lucide-react';
import { cn } from '@/lib/utils';

interface ProfileData {
  firstName: string;
  lastName: string;
  email: string;
  avatar: string;
}

interface PaymentHistoryItem {
    id: string;
    courseName: string;
    amount: number;
    status: 'Success' | 'Pending' | 'Failed';
    date: string; // "yyyy-MM-dd"
    transactionId: string;
    paymentMethod: 'JazzCash' | 'EasyPaisa' | 'Stripe';
    referenceNumber?: string;
}

const dummyPaymentHistory: PaymentHistoryItem[] = [
    {
        id: 'payment_1',
        courseName: 'Advanced Spanish',
        amount: 4999,
        status: 'Success',
        date: '2024-05-15',
        transactionId: 'txn_1a2b3c4d5e6f7g8h',
        paymentMethod: 'Stripe',
    },
    {
        id: 'payment_2',
        courseName: 'Beginner French',
        amount: 2999,
        status: 'Success',
        date: '2024-04-20',
        transactionId: 'txn_9i8j7k6l5m4n3o2p',
        paymentMethod: 'JazzCash',
        referenceNumber: 'REF123456789'
    },
    {
        id: 'payment_3',
        courseName: 'Intermediate German',
        amount: 3999,
        status: 'Failed',
        date: '2024-03-10',
        transactionId: 'txn_q1w2e3r4t5y6u7i8',
        paymentMethod: 'EasyPaisa',
    },
];

export default function ProfilePage() {
  const { toast } = useToast();
  const [isLoading, setIsLoading] = React.useState(true);
  const [profile, setProfile] = React.useState<ProfileData | null>(null);
  const [paymentHistory, setPaymentHistory] = React.useState<PaymentHistoryItem[]>([]);

  React.useEffect(() => {
    // Simulate fetching profile and payment data
    const timer = setTimeout(() => {
      setProfile({
        firstName: 'Olivia',
        lastName: 'Martin',
        email: 'olivia.martin@example.com',
        avatar: 'https://i.pravatar.cc/150?u=a042581f4e29026704d',
      });
      // In a real app, you would fetch this from '/api/payments?user_id=...'
      setPaymentHistory(dummyPaymentHistory);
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

  const renderBillingSkeleton = () => (
     <Card className="rounded-2xl shadow-sm">
        <CardHeader>
            <CardTitle>Payment History</CardTitle>
            <CardDescription>A record of your recent transactions.</CardDescription>
        </CardHeader>
        <CardContent>
            <div className="space-y-4">
                {Array.from({length: 3}).map((_, i) => (
                    <div key={i} className="flex items-center justify-between p-4 border rounded-lg">
                        <div className="flex-1 space-y-2">
                             <Skeleton className="h-5 w-1/3" />
                             <Skeleton className="h-4 w-1/4" />
                        </div>
                        <div className="w-1/4"><Skeleton className="h-6 w-24" /></div>
                        <div className="w-1/4"><Skeleton className="h-5 w-20" /></div>
                    </div>
                ))}
            </div>
        </CardContent>
    </Card>
  )

  return (
    <div className="flex min-h-screen w-full flex-col bg-background">
      <main className="flex-1 p-4 sm:px-6 md:gap-8 md:p-8">
        <div className="mx-auto w-full max-w-screen-md">
          <div className="mb-8">
            <h1 className="text-3xl font-bold tracking-tight">My Profile</h1>
            <p className="text-lg text-muted-foreground">Manage your profile and account settings.</p>
          </div>

          <Tabs defaultValue="account" className="w-full">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="account">Account</TabsTrigger>
              <TabsTrigger value="password">Password</TabsTrigger>
              <TabsTrigger value="billing">Billing</TabsTrigger>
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
             <TabsContent value="billing">
                {isLoading ? renderBillingSkeleton() : (
                    <Card className="rounded-2xl shadow-sm">
                        <CardHeader>
                            <CardTitle>Payment History</CardTitle>
                            <CardDescription>A record of your recent transactions.</CardDescription>
                        </CardHeader>
                        <CardContent>
                           {paymentHistory.length > 0 ? (
                            <div className="border rounded-md">
                                <Table>
                                    <TableHeader>
                                        <TableRow className="bg-muted/50 hover:bg-muted/50">
                                            <TableHead className="w-12"></TableHead>
                                            <TableHead>Course Name</TableHead>
                                            <TableHead>Amount</TableHead>
                                            <TableHead>Status</TableHead>
                                            <TableHead>Date</TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        {paymentHistory.map((item) => (
                                            <Collapsible key={item.id} asChild>
                                                <React.Fragment>
                                                    <TableRow className="group">
                                                        <TableCell>
                                                            <CollapsibleTrigger asChild>
                                                                <Button variant="ghost" size="icon" className="h-8 w-8">
                                                                    <ChevronDown className="h-4 w-4 transition-transform duration-200 group-data-[state=open]:rotate-180" />
                                                                </Button>
                                                            </CollapsibleTrigger>
                                                        </TableCell>
                                                        <TableCell className="font-medium">{item.courseName}</TableCell>
                                                        <TableCell>PKR {item.amount.toLocaleString()}</TableCell>
                                                        <TableCell>
                                                            <Badge variant={item.status === 'Success' ? 'default' : item.status === 'Failed' ? 'destructive' : 'secondary'} className={cn(item.status === 'Success' && 'bg-green-600/80 text-white')}>
                                                                {item.status}
                                                            </Badge>
                                                        </TableCell>
                                                        <TableCell>{new Date(item.date).toLocaleDateString('en-GB')}</TableCell>
                                                    </TableRow>
                                                    <CollapsibleContent asChild>
                                                        <tr className="bg-muted/30">
                                                          <TableCell colSpan={5} className="p-0">
                                                              <div className="p-6 grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                                                                  <div className="font-medium">
                                                                      <p className="text-muted-foreground mb-1">Transaction ID</p>
                                                                      <p>{item.transactionId}</p>
                                                                  </div>
                                                                  <div className="font-medium">
                                                                      <p className="text-muted-foreground mb-1">Payment Method</p>
                                                                      <p>{item.paymentMethod}</p>
                                                                  </div>
                                                                  {item.referenceNumber && (
                                                                    <div className="font-medium">
                                                                        <p className="text-muted-foreground mb-1">Reference No.</p>
                                                                        <p>{item.referenceNumber}</p>
                                                                    </div>
                                                                  )}
                                                              </div>
                                                          </TableCell>
                                                        </tr>
                                                    </CollapsibleContent>
                                                </React.Fragment>
                                            </Collapsible>
                                        ))}
                                    </TableBody>
                                </Table>
                            </div>
                           ) : (
                             <div className="flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-muted bg-background/50 py-12 text-center">
                                <p className="text-muted-foreground">No payments found.</p>
                             </div>
                           )}
                        </CardContent>
                    </Card>
                )}
            </TabsContent>
          </Tabs>
        </div>
      </main>
    </div>
  );
}

