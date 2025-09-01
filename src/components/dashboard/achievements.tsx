import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { MedalIcon } from '@/components/icons';
import { Badge } from '@/components/ui/badge';

const achievements = [
  {
    title: 'Perfect Week',
    description: 'Studied every day for 7 days straight.',
    icon: MedalIcon,
    color: 'text-yellow-500',
  },
  {
    title: 'Course Complete',
    description: 'Finished the "Advanced Spanish" course.',
    icon: MedalIcon,
    color: 'text-blue-500',
  },
  {
    title: 'Vocabulary Master',
    description: 'Learned 500 new words.',
    icon: MedalIcon,
    color: 'text-green-500',
  },
    {
    title: 'Early Bird',
    description: 'Completed a lesson before 8 AM.',
    icon: MedalIcon,
    color: 'text-purple-500',
  },
];

export function Achievements() {
  return (
    <Card className="rounded-2xl shadow-sm transition-all hover:shadow-lg">
      <CardHeader>
        <CardTitle className="text-lg font-bold">Achievements</CardTitle>
        <CardDescription>Your recent accomplishments.</CardDescription>
      </CardHeader>
      <CardContent className="grid gap-4">
        {achievements.slice(0, 3).map((achievement) => (
          <div key={achievement.title} className="flex items-center gap-4">
            <div className={`flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 ${achievement.color}`}>
              <achievement.icon className={`h-7 w-7`} />
            </div>
            <div className="flex-1">
              <p className="font-semibold">{achievement.title}</p>
              <p className="text-sm text-muted-foreground">
                {achievement.description}
              </p>
            </div>
          </div>
        ))}
         <div className="flex flex-wrap gap-2">
            <Badge variant="outline">+2 more</Badge>
        </div>
      </CardContent>
    </Card>
  );
}
