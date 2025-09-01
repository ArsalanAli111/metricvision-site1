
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
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';

const generateDummyLogs = () => [
  {
    id: 1,
    admin: {
      name: 'Admin User',
      avatar: 'https://i.pravatar.cc/150?u=admin',
    },
    action: 'Updated user role for "Learner 5" to "Instructor".',
    ip: '192.168.1.1',
    timestamp: '2024-10-26 10:45 AM',
    type: 'User Management',
  },
  {
    id: 2,
    admin: {
      name: 'Admin User',
      avatar: 'https://i.pravatar.cc/150?u=admin',
    },
    action: 'Deleted course "Obsolete French Course".',
    ip: '192.168.1.1',
    timestamp: '2024-10-26 09:30 AM',
    type: 'Course Management',
  },
  {
    id: 3,
    admin: {
      name: 'Admin User',
      avatar: 'https://i.pravatar.cc/150?u=admin',
    },
    action: 'Enabled Maintenance Mode.',
    ip: '203.0.113.25',
    timestamp: '2024-10-25 18:00 PM',
    type: 'System Settings',
  },
  {
    id: 4,
    admin: {
      name: 'Admin User',
      avatar: 'https://i.pravatar.cc/150?u=admin',
    },
    action: 'Exported user data.',
    ip: '192.168.1.1',
    timestamp: '2024-10-25 11:15 AM',
    type: 'Data Export',
  },
];

type AuditLog = ReturnType<typeof generateDummyLogs>[0];

export default function AdminSettingsPage() {
  const { toast } = useToast();
  const [isLoading, setIsLoading] = React.useState(true);

  // State for General Settings
  const [appName, setAppName] = React.useState('');
  const [maintenanceMode, setMaintenanceMode] = React.useState(false);

  // State for Email Templates
  const [welcomeSubject, setWelcomeSubject] = React.useState('');
  const [welcomeBody, setWelcomeBody] = React.useState('');
  const [resetSubject, setResetSubject] = React.useState('');

  // State for Audit Logs
  const [auditLogs, setAuditLogs] = React.useState<AuditLog[]>([]);

  React.useEffect(() => {
    // Simulate fetching settings and logs from a database
    const timer = setTimeout(() => {
      setAppName('LangLearn');
      setMaintenanceMode(false);
      setWelcomeSubject('Welcome to LangLearn!');
      setWelcomeBody("Hi {{name}},\n\nWelcome to the platform! We're excited to have you.");
      setResetSubject('Reset Your LangLearn Password');
      setAuditLogs(generateDummyLogs());
      setIsLoading(false);
    }, 1000);
    return () => clearTimeout(timer);
  }, []);

  const handleGeneralSave = () => {
    // In a real app, you'd call an API to save these values.
    console.log({ appName, maintenanceMode });
    toast({
      title: 'Settings Saved',
      description: 'General settings have been updated successfully.',
    });
  };

  const handleTemplateSave = () => {
    // In a real app, you'd save these email templates.
    console.log({ welcomeSubject, welcomeBody, resetSubject });
    toast({
      title: 'Templates Saved',
      description: 'Email templates have been updated successfully.',
    });
  };
  
  const renderAuditLogSkeletons = () => {
    return Array.from({ length: 4 }).map((_, i) => (
      <TableRow key={`skeleton-log-${i}`}>
        <TableCell>
          <div className="flex items-center gap-3">
            <Skeleton className="h-10 w-10 rounded-full" />
            <Skeleton className="h-5 w-24" />
          </div>
        </TableCell>
        <TableCell>
          <Skeleton className="h-5 w-full mb-2" />
          <Skeleton className="h-4 w-24" />
        </TableCell>
        <TableCell><Skeleton className="h-5 w-24" /></TableCell>
        <TableCell><Skeleton className="h-5 w-32" /></TableCell>
      </TableRow>
    ));
  }

  return (
    <div className="flex-1 bg-muted/40">
      <main className="p-4 sm:px-6 md:p-8">
        <div className="mx-auto w-full max-w-screen-xl">
            <div className="mb-8">
                <h1 className="text-3xl font-bold tracking-tight">Settings</h1>
                <p className="text-lg text-muted-foreground">Configure application settings.</p>
            </div>
            <div className="grid gap-6">
            <Card>
                <CardHeader>
                <CardTitle>General Settings</CardTitle>
                <CardDescription>
                    Manage general application settings.
                </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                 {isLoading ? (
                   <>
                    <div className="space-y-2">
                        <Skeleton className="h-4 w-24" />
                        <Skeleton className="h-10 w-full" />
                    </div>
                    <Skeleton className="h-20 w-full" />
                   </>
                 ) : (
                   <>
                    <div className="space-y-2">
                        <Label htmlFor="appName">Application Name</Label>
                        <Input 
                        id="appName" 
                        value={appName}
                        onChange={(e) => setAppName(e.target.value)} 
                        />
                    </div>
                    <div className="flex items-center justify-between space-x-2 rounded-lg border p-4">
                        <Label
                        htmlFor="maintenance-mode"
                        className="flex flex-col space-y-1"
                        >
                        <span>Maintenance Mode</span>
                        <span className="text-sm font-normal text-muted-foreground">
                            Temporarily disable access to the user-facing app.
                        </span>
                        </Label>
                        <Switch 
                        id="maintenance-mode"
                        checked={maintenanceMode}
                        onCheckedChange={setMaintenanceMode}
                        />
                    </div>
                   </>
                 )}
                </CardContent>
                <CardFooter>
                <Button onClick={handleGeneralSave}>Save Changes</Button>
                </CardFooter>
            </Card>

            <Card>
                <CardHeader>
                <CardTitle>Email Templates</CardTitle>
                <CardDescription>
                    Customize email notifications sent to users.
                </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                 {isLoading ? (
                    Array.from({length: 3}).map((_, i) => (
                      <div className="space-y-2" key={i}>
                        <Skeleton className="h-4 w-32" />
                        <Skeleton className="h-10 w-full" />
                      </div>
                    ))
                 ) : (
                  <>
                    <div className="space-y-2">
                        <Label htmlFor="welcomeEmail">Welcome Email Subject</Label>
                        <Input
                        id="welcomeEmail"
                        value={welcomeSubject}
                        onChange={(e) => setWelcomeSubject(e.target.value)}
                        />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="welcomeEmailBody">Welcome Email Body</Label>
                        <Textarea
                        id="welcomeEmailBody"
                        placeholder="Enter email body. Use {{name}} for user's name."
                        className="min-h-32"
                        value={welcomeBody}
                        onChange={(e) => setWelcomeBody(e.target.value)}
                        />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="resetPassword">Password Reset Subject</Label>
                        <Input
                        id="resetPassword"
                        value={resetSubject}
                        onChange={(e) => setResetSubject(e.target.value)}
                        />
                    </div>
                  </>
                 )}
                </CardContent>
                <CardFooter>
                <Button onClick={handleTemplateSave}>Save Templates</Button>
                </CardFooter>
            </Card>

            <Card>
                <CardHeader>
                <CardTitle>Audit Log</CardTitle>
                <CardDescription>
                    Track actions taken by administrators.
                </CardDescription>
                </CardHeader>
                <CardContent>
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Administrator</TableHead>
                          <TableHead>Action</TableHead>
                          <TableHead>IP Address</TableHead>
                          <TableHead>Timestamp</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {isLoading ? renderAuditLogSkeletons() : auditLogs.map((log) => (
                          <TableRow key={log.id}>
                            <TableCell>
                              <div className="flex items-center gap-3">
                                <Avatar>
                                  <AvatarImage src={log.admin.avatar} alt={log.admin.name} />
                                  <AvatarFallback>{log.admin.name.charAt(0)}</AvatarFallback>
                                </Avatar>
                                <p className="font-medium">{log.admin.name}</p>
                              </div>
                            </TableCell>
                            <TableCell>
                              <p>{log.action}</p>
                              <Badge variant="outline">{log.type}</Badge>
                            </TableCell>
                            <TableCell>{log.ip}</TableCell>
                            <TableCell>{log.timestamp}</TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                </CardContent>
            </Card>
            </div>
        </div>
      </main>
    </div>
  );
}
