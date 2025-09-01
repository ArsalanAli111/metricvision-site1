
'use client';

import * as React from 'react';
import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis, Tooltip } from 'recharts';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { ChartContainer, ChartTooltipContent, type ChartConfig } from '@/components/ui/chart';

const weeklyData = [
  { day: 'Mon', hours: 2.5 }, { day: 'Tue', hours: 3 }, { day: 'Wed', hours: 4 },
  { day: 'Thu', hours: 2 }, { day: 'Fri', hours: 5.5 }, { day: 'Sat', hours: 6 }, { day: 'Sun', hours: 1.9 },
];
const monthlyData = weeklyData.map(d => ({ ...d, hours: d.hours * 4 + Math.random() * 5 }));
const yearlyData = weeklyData.map(d => ({ ...d, hours: d.hours * 52 + Math.random() * 20 }));


const chartData: { [key: string]: { day: string, hours: number }[] } = {
  '7': weeklyData,
  '30': monthlyData,
  '90': yearlyData,
};

const totalHours: { [key: string]: string } = {
    '7': '24.9 hrs',
    '30': '112.5 hrs',
    '90': '1350.2 hrs',
}

const chartConfig = {
  hours: {
    label: 'Hours',
    color: 'hsl(var(--primary))',
  },
} satisfies ChartConfig;

export function ActivityChart() {
  const [timeRange, setTimeRange] = React.useState('7');

  return (
    <Card className="rounded-2xl shadow-sm transition-all hover:shadow-lg">
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <div className="grid gap-1">
          <CardTitle className="text-lg font-bold">Activity</CardTitle>
          <p className="text-2xl font-bold text-primary">{totalHours[timeRange]}</p>
        </div>
        <Select value={timeRange} onValueChange={setTimeRange}>
          <SelectTrigger className="w-auto rounded-full">
            <SelectValue placeholder="Select" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="7">Last 7 days</SelectItem>
            <SelectItem value="30">Last 30 days</SelectItem>
            <SelectItem value="90">Last 90 days</SelectItem>
          </SelectContent>
        </Select>
      </CardHeader>
      <CardContent>
        <div className="aspect-[16/9] w-full">
          <ChartContainer config={chartConfig} className="h-full w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData[timeRange]} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <XAxis dataKey="day" stroke="#888888" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#888888" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `${value}h`} />
                <Tooltip
                  cursor={{ fill: 'hsl(var(--primary)/0.1)' }}
                  content={<ChartTooltipContent
                    formatter={(value) => `${value} hours`}
                    indicator='dot'
                    hideLabel
                  />}
                />
                <Bar dataKey="hours" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </ChartContainer>
        </div>
      </CardContent>
    </Card>
  );
}
