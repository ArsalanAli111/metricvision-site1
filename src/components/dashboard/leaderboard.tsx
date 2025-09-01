import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Trophy } from 'lucide-react';

const users = [
  { name: 'You', points: 1250, rank: 3, avatar: 'https://i.pravatar.cc/150?u=a042581f4e29026704d' },
  { name: 'Giulia Rossi', points: 1480, rank: 1, avatar: 'https://picsum.photos/id/1025/100/100' },
  { name: 'Klaus Mueller', points: 1320, rank: 2, avatar: 'https://picsum.photos/id/1011/100/100' },
  { name: 'Yuki Tanaka', points: 1100, rank: 4, avatar: 'https://picsum.photos/id/1035/100/100' },
];

export function Leaderboard() {
  return (
    <Card className="rounded-2xl shadow-sm transition-all hover:shadow-lg">
      <CardHeader>
        <CardTitle className="text-lg font-bold">Weekly Leaderboard</CardTitle>
        <CardDescription>See how you stack up against others.</CardDescription>
      </CardHeader>
      <CardContent className="grid gap-4">
        {users.sort((a,b) => a.rank - b.rank).map((user, index) => (
          <div key={user.name} className={`flex items-center gap-4 rounded-lg p-2 ${user.name === 'You' ? 'bg-primary/10' : ''}`}>
            <div className="flex w-6 items-center justify-center font-bold">
                {user.rank === 1 ? <Trophy className="h-5 w-5 text-yellow-500" /> : user.rank}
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
      </CardContent>
    </Card>
  );
}
