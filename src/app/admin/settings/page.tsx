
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

export default function AdminSettingsPage() {
  const { toast } = useToast();

  // State for General Settings
  const [appName, setAppName] = React.useState('LangLearn');
  const [maintenanceMode, setMaintenanceMode] = React.useState(false);

  // State for Email Templates
  const [welcomeSubject, setWelcomeSubject] = React.useState('Welcome to LangLearn!');
  const [welcomeBody, setWelcomeBody] = React.useState('');
  const [resetSubject, setResetSubject] = React.useState('Reset Your LangLearn Password');

  const handleGeneralSave = () => {
    // In a real app, you'd save these values to a database or config file.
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
                    <p className="text-sm text-muted-foreground">Audit log functionality would be implemented here.</p>
                </CardContent>
            </Card>
            </div>
        </div>
      </main>
    </div>
  );
}
