
'use client';

import * as React from 'react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter,
} from '@/components/ui/card';
import { MedalIcon } from '@/components/icons';
import { Button } from '@/components/ui/button';

const allAchievements = [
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
  {
    title: 'Community Helper',
    description: 'Answered 10 questions in the forums.',
    icon: MedalIcon,
    color: 'text-orange-500',
  },
];

export function Achievements() {
  const [showAll, setShowAll] = React.useState(false);
  const displayedAchievements = showAll ? allAchievements : allAchievements.slice(0, 3);

  return (
    <Card className="rounded-2xl shadow-sm transition-all hover:shadow-lg flex flex-col">
      <CardHeader>
        <CardTitle className="text-lg font-bold">Achievements</CardTitle>
        <CardDescription>Your recent accomplishments.</CardDescription>
      </CardHeader>
      <CardContent className="grid gap-4 flex-1">
        {displayedAchievements.map((achievement) => (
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
      </CardContent>
      <CardFooter>
        <Button 
          variant="secondary" 
          className="w-full"
          onClick={() => setShowAll(!showAll)}
        >
          {showAll ? 'Show Less' : 'View All Achievements'}
        </Button>
      </CardFooter>
    </Card>
  );
}
