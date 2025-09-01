import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';

export function ProgressStats() {
  return (
    <Card className="rounded-2xl shadow-sm transition-all hover:shadow-md">
      <CardHeader>
        <CardTitle className="text-lg font-bold">Progress statistics</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col items-center gap-4">
        <div className="relative h-32 w-32">
          <svg className="h-full w-full" viewBox="0 0 36 36">
            <path
              className="stroke-current text-gray-200"
              d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
              fill="none"
              strokeWidth="3"
            />
            <path
              className="stroke-current text-primary"
              strokeDasharray="64, 100"
              d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
              fill="none"
              strokeLinecap="round"
              strokeWidth="3"
              transform="rotate(90 18 18)"
            />
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-3xl font-bold">64%</span>
          </div>
        </div>
        <Progress value={64} className="h-2 w-full" />
        <div className="flex w-full flex-col justify-between gap-2 pt-2 sm:flex-row">
          <Badge variant="outline" className="flex-1 justify-center py-2 text-sm font-normal">
            <span className="mr-2 h-2 w-2 rounded-full bg-blue-500"></span>
            In progress <span className="ml-2 font-bold">8</span>
          </Badge>
          <Badge variant="outline" className="flex-1 justify-center py-2 text-sm font-normal">
            <span className="mr-2 h-2 w-2 rounded-full bg-green-500"></span>
            Completed <span className="ml-2 font-bold">25</span>
          </Badge>
          <Badge variant="outline" className="flex-1 justify-center py-2 text-sm font-normal">
            <span className="mr-2 h-2 w-2 rounded-full bg-gray-400"></span>
            Upcoming <span className="ml-2 font-bold">12</span>
          </Badge>
        </div>
      </CardContent>
    </Card>
  );
}
