
'use client';

import * as React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Trophy } from 'lucide-react';

const weeklyUsers = [
  { name: 'You', points: 1250, rank: 3, avatar: 'https://i.pravatar.cc/150?u=a042581f4e29026704d' },
  { name: 'Giulia Rossi', points: 1480, rank: 1, avatar: 'https://picsum.photos/id/1025/100/100' },
  { name: 'Klaus Mueller', points: 1320, rank: 2, avatar: 'https://picsum.photos/id/1011/100/100' },
  { name: 'Yuki Tanaka', points: 1100, rank: 4, avatar: 'https://picsum.photos/id/1035/100/100' },
  { name: 'Jean Dupont', points: 950, rank: 5, avatar: 'https://picsum.photos/id/1005/100/100' },
];

const monthlyUsers = [
  { name: 'Giulia Rossi', points: 5920, rank: 1, avatar: 'https://picsum.photos/id/1025/100/100' },
  { name: 'You', points: 5100, rank: 2, avatar: 'https://i.pravatar.cc/150?u=a042581f4e29026704d' },
  { name: 'Klaus Mueller', points: 4850, rank: 3, avatar: 'https://picsum.photos/id/1011/100/100' },
  { name: 'Yuki Tanaka', points: 4500, rank: 4, avatar: 'https://picsum.photos/id/1035/100/100' },
  { name: 'Jean Dupont', points: 4200, rank: 5, avatar: 'https://picsum.photos/id/1005/100/100' },
];

const allTimeUsers = [
  { name: 'Jean Dupont', points: 25400, rank: 1, avatar: 'https://picsum.photos/id/1005/100/100' },
  { name: 'Giulia Rossi', points: 23100, rank: 2, avatar: 'https://picsum.photos/id/1025/100/100' },
  { name: 'Klaus Mueller', points: 21800, rank: 3, avatar: 'https://picsum.photos/id/1011/100/100' },
  { name: 'You', points: 18500, rank: 4, avatar: 'https://i.pravatar.cc/150?u=a042581f4e29026704d' },
  { name: 'Yuki Tanaka', points: 17200, rank: 5, avatar: 'https://picsum.photos/id/1035/100/100' },
];

const leaderboardData = {
  weekly: weeklyUsers,
  monthly: monthlyUsers,
  allTime: allTimeUsers,
};

type Period = 'weekly' | 'monthly' | 'allTime';

export function Leaderboard() {
  const [period, setPeriod] = React.useState<Period>('weekly');

  const renderRankIcon = (rank: number) => {
    if (rank === 1) return <Trophy className="h-5 w-5 text-yellow-500" />;
    if (rank === 2) return <Trophy className="h-5 w-5 text-slate-400" />;
    if (rank === 3) return <Trophy className="h-5 w-5 text-amber-700" />;
    return rank;
  };

  return (
    <Card className="rounded-2xl shadow-sm transition-all hover:shadow-lg">
      <CardHeader>
        <CardTitle className="text-lg font-bold">Leaderboard</CardTitle>
        <CardDescription>See how you stack up against others.</CardDescription>
      </CardHeader>
      <CardContent>
        <Tabs value={period} onValueChange={(value) => setPeriod(value as Period)} className="w-full">
          <TabsList className="grid w-full grid-cols-3 mb-4">
            <TabsTrigger value="weekly">Weekly</TabsTrigger>
            <TabsTrigger value="monthly">Monthly</TabsTrigger>
            <TabsTrigger value="allTime">All Time</TabsTrigger>
          </TabsList>
          
          <div className="grid gap-4">
            {leaderboardData[period].sort((a,b) => a.rank - b.rank).map((user) => (
              <div key={user.name} className={`flex items-center gap-4 rounded-lg p-2 ${user.name === 'You' ? 'bg-primary/10 ring-2 ring-primary/20' : ''}`}>
                <div className="flex w-6 items-center justify-center font-bold text-muted-foreground">
                    {renderRankIcon(user.rank)}
                </div>
                <Avatar className="h-9 w-9">
                  <AvatarImage src={user.avatar} alt={user.name} />
                  <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <p className={`font-semibold ${user.name === 'You' ? 'text-primary' : ''}`}>{user.name}</p>
                </div>
                <div className="text-right font-bold">
                  <p>{user.points.toLocaleString()}</p>
                </div>
              </div>
            ))}
          </div>

        </Tabs>
      </CardContent>
    </Card>
  );
}
