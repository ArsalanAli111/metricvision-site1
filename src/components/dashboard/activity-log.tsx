import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { ArrowUpRight } from 'lucide-react';

const activities = [
  {
    name: 'Olivia Martin',
    email: 'olivia.martin@email.com',
    action: 'created a new report',
    target: 'Q4 Financials',
    time: '5m ago',
    avatar: 'https://i.pravatar.cc/150?u=a042581f4e29026704d',
  },
  {
    name: 'Jackson Lee',
    email: 'jackson.lee@email.com',
    action: 'updated a dashboard',
    target: 'Marketing KPIs',
    time: '15m ago',
    avatar: 'https://i.pravatar.cc/150?u=a042581f4e29026705d',
  },
  {
    name: 'System',
    email: '',
    action: 'completed a data sync',
    target: 'from Salesforce',
    time: '30m ago',
    avatar: null,
  },
  {
    name: 'Isabella Nguyen',
    email: 'isabella.nguyen@email.com',
    action: 'subscribed to a new plan',
    target: 'Pro Tier',
    time: '1h ago',
    avatar: 'https://i.pravatar.cc/150?u=a042581f4e29026706d',
  },
   {
    name: 'William Kim',
    email: 'will@email.com',
    action: 'commented on a chart',
    target: 'YoY Revenue',
    time: '2h ago',
    avatar: 'https://i.pravatar.cc/150?u=a042581f4e29026707d',
  },
];

export function ActivityLog() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent Activity</CardTitle>
        <CardDescription>A log of recent system events and user actions.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {activities.map((activity, index) => (
          <div key={index} className="flex items-start gap-4">
            <Avatar className="h-9 w-9">
              {activity.avatar ? <AvatarImage src={activity.avatar} alt="Avatar" /> : null}
              <AvatarFallback>{activity.name.charAt(0)}</AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <p className="text-sm">
                <span className="font-medium">{activity.name}</span> {activity.action}{' '}
                <span className="font-medium text-primary">{activity.target}</span>.
              </p>
              <p className="text-xs text-muted-foreground">{activity.time}</p>
            </div>
          </div>
        ))}
        <Button variant="outline" className="w-full">
          View All Activities <ArrowUpRight className="ml-2 h-4 w-4" />
        </Button>
      </CardContent>
    </Card>
  );
}
