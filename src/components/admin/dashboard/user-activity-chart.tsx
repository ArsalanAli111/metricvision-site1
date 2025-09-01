
'use client';

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  ChartContainer,
  ChartTooltipContent,
  type ChartConfig,
} from '@/components/ui/chart';
import { BarChart, Bar, ResponsiveContainer, XAxis, YAxis, Tooltip } from 'recharts';

const userActivityData = [
  { day: 'Mon', users: 150 },
  { day: 'Tue', users: 200 },
  { day: 'Wed', users: 180 },
  { day: 'Thu', users: 220 },
  { day: 'Fri', users: 250 },
  { day: 'Sat', users: 300 },
  { day: 'Sun', users: 280 },
];

const chartConfig = {
  users: {
    label: 'Active Users',
    color: 'hsl(var(--primary))',
  },
} satisfies ChartConfig;

export function UserActivityChart() {
  return (
    <Card className="lg:col-span-2">
      <CardHeader>
        <CardTitle>User Activity</CardTitle>
        <CardDescription>Daily active users this week.</CardDescription>
      </CardHeader>
      <CardContent className="pl-2">
        <div className="h-[300px] w-full">
          <ChartContainer config={chartConfig} className="h-full w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={userActivityData} margin={{ top: 20, right: 20, left: -10, bottom: 0 }}>
                <XAxis
                  dataKey="day"
                  stroke="#888888"
                  fontSize={12}
                  tickLine={false}
                  axisLine={false}
                />
                <YAxis
                  stroke="#888888"
                  fontSize={12}
                  tickLine={false}
                  axisLine={false}
                  tickFormatter={(value) => `${value}`}
                />
                <Tooltip
                  cursor={{ fill: 'hsl(var(--primary)/0.1)' }}
                  content={<ChartTooltipContent indicator="dot" />}
                />
                <Bar
                  dataKey="users"
                  fill="hsl(var(--primary))"
                  radius={[4, 4, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </ChartContainer>
        </div>
      </CardContent>
    </Card>
  );
}
