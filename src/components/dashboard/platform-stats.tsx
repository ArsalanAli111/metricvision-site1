
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { WebIcon, MobileIcon, VrIcon } from '@/components/icons';

const platforms = [
  {
    name: 'Web',
    lessons: 124,
    hours: 18.2,
    icon: WebIcon,
  },
  {
    name: 'Mobile App',
    lessons: 68,
    hours: 5.7,
    icon: MobileIcon,
  },
  {
    name: 'VR App',
    lessons: 12,
    hours: 1.0,
    icon: VrIcon,
  },
];

export function PlatformStats() {
  return (
    <Card className="rounded-2xl shadow-sm transition-all hover:shadow-lg">
      <CardHeader>
        <CardTitle className="text-lg font-bold">By platform</CardTitle>
      </CardHeader>
      <CardContent className="grid gap-4">
        {platforms.map((platform) => (
          <div key={platform.name} className="flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
              <platform.icon className="h-6 w-6 text-primary" />
            </div>
            <div className="flex-1">
              <p className="font-semibold">{platform.name}</p>
              <p className="text-sm text-muted-foreground">
                {platform.lessons} lessons
              </p>
            </div>
            <div className="text-right">
              <p className="font-bold">{platform.hours.toFixed(1)}</p>
              <p className="text-sm text-muted-foreground">hours</p>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
