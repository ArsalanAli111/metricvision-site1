import { Header } from '@/components/layout/header';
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

export default function SettingsPage() {
  return (
    <div className="flex min-h-screen w-full flex-col bg-background">
      <Header />
      <main className="flex-1 p-4 sm:px-6 md:gap-8 md:p-8">
        <div className="mx-auto w-full max-w-screen-md">
          <div className="mb-8">
            <h1 className="text-3xl font-bold tracking-tight">Settings</h1>
            <p className="text-lg text-muted-foreground">
              Customize your application experience.
            </p>
          </div>
          <div className="grid gap-6">
            <Card className="rounded-2xl shadow-sm">
              <CardHeader>
                <CardTitle>Notifications</CardTitle>
                <CardDescription>
                  Manage how you receive notifications.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-center justify-between space-x-2 rounded-lg border p-4">
                  <Label htmlFor="email-notifications" className="flex flex-col space-y-1">
                    <span>Email Notifications</span>
                    <span className="text-sm font-normal text-muted-foreground">
                      Receive updates and summaries in your inbox.
                    </span>
                  </Label>
                  <Switch id="email-notifications" defaultChecked />
                </div>
                 <div className="flex items-center justify-between space-x-2 rounded-lg border p-4">
                  <Label htmlFor="push-notifications" className="flex flex-col space-y-1">
                    <span>Push Notifications</span>
                    <span className="text-sm font-normal text-muted-foreground">
                      Get real-time alerts on your devices.
                    </span>
                  </Label>
                  <Switch id="push-notifications" />
                </div>
                 <div className="space-y-2">
                    <h4 className="font-semibold">Notification Types</h4>
                    <div className="grid gap-2 pl-2">
                      <div className="flex items-center space-x-3">
                        <Checkbox id="lesson-reminders" defaultChecked />
                        <Label htmlFor="lesson-reminders">Lesson Reminders</Label>
                      </div>
                      <div className="flex items-center space-x-3">
                        <Checkbox id="new-messages" defaultChecked />
                        <Label htmlFor="new-messages">New Messages</Label>
                      </div>
                       <div className="flex items-center space-x-3">
                        <Checkbox id="course-updates" />
                        <Label htmlFor="course-updates">Course Updates</Label>
                      </div>
                    </div>
                  </div>
              </CardContent>
              <CardFooter>
                <Button>Save Preferences</Button>
              </CardFooter>
            </Card>
            <Card className="rounded-2xl shadow-sm">
              <CardHeader>
                <CardTitle>Appearance</CardTitle>
                <CardDescription>
                    Customize the look and feel of the application.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                    <Label htmlFor="theme">Theme</Label>
                    <Select defaultValue="light">
                        <SelectTrigger>
                            <SelectValue placeholder="Select theme" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="light">Light</SelectItem>
                            <SelectItem value="dark">Dark</SelectItem>
                            <SelectItem value="system">System</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
                 <div className="space-y-2">
                    <Label htmlFor="language">Language</Label>
                    <Select defaultValue="en">
                        <SelectTrigger>
                            <SelectValue placeholder="Select language" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="en">English</SelectItem>
                            <SelectItem value="es">Español</SelectItem>
                            <SelectItem value="fr">Français</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
              </CardContent>
               <CardFooter>
                <Button>Save Preferences</Button>
              </CardFooter>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}
