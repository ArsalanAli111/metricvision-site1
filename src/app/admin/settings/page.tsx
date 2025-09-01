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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { Textarea } from '@/components/ui/textarea';

export default function AdminSettingsPage() {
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
                    <Input id="appName" defaultValue="LangLearn" />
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
                    <Switch id="maintenance-mode" />
                </div>
                </CardContent>
                <CardFooter>
                <Button>Save Changes</Button>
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
                    defaultValue="Welcome to LangLearn!"
                    />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="welcomeEmailBody">Welcome Email Body</Label>
                    <Textarea
                    id="welcomeEmailBody"
                    placeholder="Enter email body. Use {{name}} for user's name."
                    className="min-h-32"
                    />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="resetPassword">Password Reset Subject</Label>
                    <Input
                    id="resetPassword"
                    defaultValue="Reset Your LangLearn Password"
                    />
                </div>
                </CardContent>
                <CardFooter>
                <Button>Save Templates</Button>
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
