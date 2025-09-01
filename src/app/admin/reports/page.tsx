
'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from '@/components/ui/chart';
import { BarChart, Bar, ResponsiveContainer, XAxis, YAxis, PieChart, Pie, Cell } from 'recharts';
import { Button } from '@/components/ui/button';
import { Calendar as CalendarIcon, DollarSign, Users } from "lucide-react"
import { DateRange } from "react-day-picker"
import { addDays, format, subDays } from "date-fns"
import { cn } from "@/lib/utils"
import { Calendar } from "@/components/ui/calendar"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import * as React from 'react';
import { Skeleton } from '@/components/ui/skeleton';

// --- Initial Data Sets ---
const initialUserGrowthData = [
  { month: 'Jan', users: 250 }, { month: 'Feb', users: 310 }, { month: 'Mar', users: 450 },
  { month: 'Apr', users: 560 }, { month: 'May', users: 720 }, { month: 'Jun', users: 890 },
];
const initialRevenueData = [
    { month: 'Jan', revenue: 1200 }, { month: 'Feb', revenue: 1800 }, { month: 'Mar', revenue: 2500 },
    { month: 'Apr', revenue: 2300 }, { month: 'May', revenue: 3100 }, { month: 'Jun', revenue: 4200 },
];
const initialCourseCompletionData = [
  { course: 'Spanish B2', value: 85, fill: 'hsl(var(--chart-1))' }, { course: 'French A1', value: 72, fill: 'hsl(var(--chart-2))' },
  { course: 'German B1', value: 65, fill: 'hsl(var(--chart-3))' }, { course: 'Italian A2', value: 91, fill: 'hsl(var(--chart-4))' },
  { course: 'Japanese N5', value: 55, fill: 'hsl(var(--chart-5))' },
];
const initialPlatformUsageData = [
    { name: 'Web', value: 65, fill: 'hsl(var(--chart-1))' }, { name: 'Mobile', value: 25, fill: 'hsl(var(--chart-2))' },
    { name: 'VR', value: 10, fill: 'hsl(var(--chart-3))' },
];
const initialCourseRevenueData = [
    { course: 'Spanish B2', revenue: 12500, fill: 'hsl(var(--chart-1))' }, { course: 'French A1', revenue: 8800, fill: 'hsl(var(--chart-2))' },
    { course: 'German B1', revenue: 9500, fill: 'hsl(var(--chart-3))' }, { course: 'Italian A2', revenue: 11200, fill: 'hsl(var(--chart-4))' },
    { course: 'Japanese N5', revenue: 7600, fill: 'hsl(var(--chart-5))' },
];
const initialCourseEnrollmentData = [
    { course: 'Spanish B2', enrollments: 250, fill: 'hsl(var(--chart-1))' }, { course: 'French A1', enrollments: 180, fill: 'hsl(var(--chart-2))' },
    { course: 'German B1', enrollments: 210, fill: 'hsl(var(--chart-3))' }, { course: 'Italian A2', enrollments: 230, fill: 'hsl(var(--chart-4))' },
    { course: 'Japanese N5', enrollments: 150, fill: 'hsl(var(--chart-5))' },
];


// --- Chart Configurations ---
const userGrowthChartConfig = { users: { label: 'New Users', color: 'hsl(var(--chart-1))' } } satisfies ChartConfig;
const courseCompletionChartConfig = { value: { label: 'Completion Rate' }, ...Object.fromEntries(initialCourseCompletionData.map(d => [d.course, { label: d.course, color: d.fill }])) } satisfies ChartConfig;
const revenueChartConfig = { revenue: { label: 'Revenue ($)', color: 'hsl(var(--chart-2))' } } satisfies ChartConfig;
const platformUsageChartConfig = { value: { label: 'Platform Usage' }, ...Object.fromEntries(initialPlatformUsageData.map(d => [d.name, { label: d.name, color: d.fill }])) } satisfies ChartConfig;
const courseRevenueChartConfig = { revenue: { label: 'Revenue', color: 'hsl(var(--chart-3))' } } satisfies ChartConfig;
const courseEnrollmentChartConfig = { enrollments: { label: 'Enrollments', color: 'hsl(var(--chart-4))' } } satisfies ChartConfig;


// --- Data Generation for Filters ---
const generateRandomizedData = () => ({
  userGrowth: initialUserGrowthData.map(d => ({ ...d, users: d.users + Math.floor(Math.random() * 200) - 100 })),
  revenue: initialRevenueData.map(d => ({ ...d, revenue: d.revenue + Math.floor(Math.random() * 1000) - 500 })),
  courseCompletion: initialCourseCompletionData.map(d => ({ ...d, value: Math.min(100, d.value + Math.floor(Math.random() * 20) - 10) })),
  platformUsage: initialPlatformUsageData.map(d => ({ ...d, value: d.value + Math.floor(Math.random() * 10) - 5 })),
  courseRevenue: initialCourseRevenueData.map(d => ({ ...d, revenue: d.revenue + Math.floor(Math.random() * 2000) - 1000 })),
  courseEnrollment: initialCourseEnrollmentData.map(d => ({ ...d, enrollments: d.enrollments + Math.floor(Math.random() * 50) - 25 })),
});


export default function AdminReportsPage() {
  const [date, setDate] = React.useState<DateRange | undefined>(undefined);
  const [activeFilter, setActiveFilter] = React.useState<string>('30');
  const [isLoading, setIsLoading] = React.useState(true);
  
  // State for chart data
  const [userGrowthData, setUserGrowthData] = React.useState<typeof initialUserGrowthData>([]);
  const [revenueData, setRevenueData] = React.useState<typeof initialRevenueData>([]);
  const [courseCompletionData, setCourseCompletionData] = React.useState<typeof initialCourseCompletionData>([]);
  const [platformUsageData, setPlatformUsageData] = React.useState<typeof initialPlatformUsageData>([]);
  const [courseRevenueData, setCourseRevenueData] = React.useState<typeof initialCourseRevenueData>([]);
  const [courseEnrollmentData, setCourseEnrollmentData] = React.useState<typeof initialCourseEnrollmentData>([]);

  React.useEffect(() => {
    // Set initial date range on the client to avoid hydration mismatch
    setDate({ from: subDays(new Date(), 29), to: new Date() });
    
    // Simulate initial data fetch
    const timer = setTimeout(() => {
      setUserGrowthData(initialUserGrowthData);
      setRevenueData(initialRevenueData);
      setCourseCompletionData(initialCourseCompletionData);
      setPlatformUsageData(initialPlatformUsageData);
      setCourseRevenueData(initialCourseRevenueData);
      setCourseEnrollmentData(initialCourseEnrollmentData);
      setIsLoading(false);
    }, 1500);

    return () => clearTimeout(timer);
  }, []);


  const applyFilters = () => {
    setIsLoading(true);
    // Simulate fetching new data based on filters
    setTimeout(() => {
      const newData = generateRandomizedData();
      setUserGrowthData(newData.userGrowth);
      setRevenueData(newData.revenue);
      setCourseCompletionData(newData.courseCompletion);
      setPlatformUsageData(newData.platformUsage);
      setCourseRevenueData(newData.courseRevenue);
      setCourseEnrollmentData(newData.courseEnrollment);
      setIsLoading(false);
    }, 1000);
  };
  
  const handleFilterClick = (days: number) => {
    setActiveFilter(String(days));
    setDate({ from: subDays(new Date(), days - 1), to: new Date() });
    applyFilters();
  };

  const handleDateApply = () => {
    setActiveFilter('custom');
    applyFilters();
  }
  
  const renderChartSkeleton = () => (
    <Card>
      <CardHeader>
        <Skeleton className="h-6 w-1/2" />
        <Skeleton className="h-4 w-3/4" />
      </CardHeader>
      <CardContent>
        <Skeleton className="h-[300px] w-full" />
      </CardContent>
    </Card>
  )

  return (
    <div className="flex-1 bg-muted/40">
      <main className="p-4 sm:px-6 md:p-8">
        <div className="mx-auto w-full max-w-screen-xl">
            <div className="mb-8">
                <h1 className="text-3xl font-bold tracking-tight">Reports & Analytics</h1>
                <p className="text-lg text-muted-foreground">Analyze trends and key metrics.</p>
            </div>

            <div className="mb-6 flex flex-wrap items-center gap-4">
                <Popover>
                  <PopoverTrigger asChild>
                    <Button
                      id="date"
                      variant={"outline"}
                      className={cn(
                        "w-[300px] justify-start text-left font-normal",
                        !date && "text-muted-foreground"
                      )}
                      disabled={isLoading}
                    >
                      <CalendarIcon className="mr-2 h-4 w-4" />
                      {date?.from ? (
                        date.to ? (
                          <>
                            {format(date.from, "LLL dd, y")} -{" "}
                            {format(date.to, "LLL dd, y")}
                          </>
                        ) : (
                          format(date.from, "LLL dd, y")
                        )
                      ) : (
                        <span>Pick a date</span>
                      )}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0" align="start">
                    <Calendar
                      initialFocus
                      mode="range"
                      defaultMonth={date?.from}
                      selected={date}
                      onSelect={setDate}
                      numberOfMonths={2}
                    />
                  </PopoverContent>
                </Popover>
                <div className="flex items-center gap-2">
                    <Button variant={activeFilter === '7' ? 'default' : 'outline'} onClick={() => handleFilterClick(7)} disabled={isLoading}>Last 7 Days</Button>
                    <Button variant={activeFilter === '30' ? 'default' : 'outline'} onClick={() => handleFilterClick(30)} disabled={isLoading}>Last 30 Days</Button>
                    <Button variant={activeFilter === 'custom' ? 'default' : 'outline'} onClick={handleDateApply} disabled={isLoading}>Apply</Button>
                </div>
            </div>

            <div className="grid gap-6 grid-cols-1 lg:grid-cols-2">
                {isLoading ? (
                  <>
                    {renderChartSkeleton()}
                    {renderChartSkeleton()}
                    {renderChartSkeleton()}
                    {renderChartSkeleton()}
                    {renderChartSkeleton()}
                    {renderChartSkeleton()}
                  </>
                ) : (
                  <>
                    <Card>
                      <CardHeader>
                          <CardTitle>User Growth</CardTitle>
                          <CardDescription>New users over the selected period.</CardDescription>
                      </CardHeader>
                      <CardContent>
                          <div className="h-[300px] w-full pl-2">
                          <ChartContainer config={userGrowthChartConfig} className="h-full w-full">
                              <ResponsiveContainer width="100%" height="100%">
                              <BarChart data={userGrowthData} margin={{ top: 20, right: 20, left: -10, bottom: 0 }}>
                                  <XAxis dataKey="month" stroke="#888888" fontSize={12} tickLine={false} axisLine={false} />
                                  <YAxis stroke="#888888" fontSize={12} tickLine={false} axisLine={false} />
                                  <ChartTooltip cursor={false} content={<ChartTooltipContent indicator="dot" />} />
                                  <Bar dataKey="users" fill="hsl(var(--chart-1))" radius={[4, 4, 0, 0]} />
                              </BarChart>
                              </ResponsiveContainer>
                          </ChartContainer>
                          </div>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader>
                          <CardTitle>Course Completion Rates</CardTitle>
                          <CardDescription>Average completion rate across top courses.</CardDescription>
                      </CardHeader>
                      <CardContent>
                          <div className="h-[300px] w-full pl-2">
                              <ChartContainer config={courseCompletionChartConfig} className="h-full w-full">
                                  <ResponsiveContainer width="100%" height="100%">
                                  <BarChart layout="vertical" data={courseCompletionData} margin={{ top: 0, right: 30, left: -20, bottom: 0 }}>
                                      <XAxis type="number" stroke="#888888" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `${value}%`} />
                                      <YAxis type="category" dataKey="course" stroke="#888888" fontSize={12} tickLine={false} axisLine={false} width={100} />
                                      <ChartTooltip cursor={false} content={<ChartTooltipContent indicator="dot" />} />
                                      <Bar dataKey="value" radius={[0, 4, 4, 0]}>
                                          {courseCompletionData.map((entry, index) => (
                                              <Cell key={`cell-${index}`} fill={entry.fill} />
                                          ))}
                                      </Bar>
                                  </BarChart>
                                  </ResponsiveContainer>
                              </ChartContainer>
                          </div>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader>
                          <CardTitle>Monthly Revenue</CardTitle>
                          <CardDescription>Revenue from course subscriptions.</CardDescription>
                      </CardHeader>
                      <CardContent>
                          <div className="h-[300px] w-full pl-2">
                          <ChartContainer config={revenueChartConfig} className="h-full w-full">
                              <ResponsiveContainer width="100%" height="100%">
                              <BarChart data={revenueData} margin={{ top: 20, right: 20, left: -10, bottom: 0 }}>
                                  <XAxis dataKey="month" stroke="#888888" fontSize={12} tickLine={false} axisLine={false} />
                                  <YAxis stroke="#888888" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `$${value/1000}k`} />
                                  <ChartTooltip cursor={false} content={<ChartTooltipContent indicator="dot" />} />
                                  <Bar dataKey="revenue" fill="hsl(var(--chart-2))" radius={[4, 4, 0, 0]} />
                              </BarChart>
                              </ResponsiveContainer>
                          </ChartContainer>
                          </div>
                      </CardContent>
                    </Card>
                    
                    <Card>
                      <CardHeader>
                          <CardTitle>Platform Usage</CardTitle>
                          <CardDescription>Distribution of users across platforms.</CardDescription>
                      </CardHeader>
                      <CardContent className='flex justify-center'>
                          <div className="h-[300px] w-[300px]">
                            <ChartContainer config={platformUsageChartConfig} className="h-full w-full">
                              <ResponsiveContainer width="100%" height="100%">
                                  <PieChart>
                                      <Pie data={platformUsageData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={120} label>
                                          {platformUsageData.map((entry, index) => (
                                              <Cell key={`cell-${index}`} fill={entry.fill} />
                                          ))}
                                      </Pie>
                                      <ChartTooltip cursor={false} content={<ChartTooltipContent indicator="dot" hideLabel />} />
                                  </PieChart>
                              </ResponsiveContainer>
                            </ChartContainer>
                          </div>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader>
                          <CardTitle className="flex items-center gap-2"><DollarSign className="h-5 w-5" />Revenue by Course</CardTitle>
                          <CardDescription>Total revenue generated by each course.</CardDescription>
                      </CardHeader>
                      <CardContent>
                          <div className="h-[300px] w-full pl-2">
                              <ChartContainer config={courseRevenueChartConfig} className="h-full w-full">
                                  <ResponsiveContainer width="100%" height="100%">
                                  <BarChart layout="vertical" data={courseRevenueData} margin={{ top: 0, right: 30, left: -20, bottom: 0 }}>
                                      <XAxis type="number" stroke="#888888" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `$${value/1000}k`} />
                                      <YAxis type="category" dataKey="course" stroke="#888888" fontSize={12} tickLine={false} axisLine={false} width={100} />
                                      <ChartTooltip cursor={false} content={<ChartTooltipContent indicator="dot" />} />
                                      <Bar dataKey="revenue" radius={[0, 4, 4, 0]}>
                                          {courseRevenueData.map((entry, index) => (
                                              <Cell key={`cell-${index}`} fill={entry.fill} />
                                          ))}
                                      </Bar>
                                  </BarChart>
                                  </ResponsiveContainer>
                              </ChartContainer>
                          </div>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader>
                          <CardTitle className="flex items-center gap-2"><Users className="h-5 w-5" />Enrollments by Course</CardTitle>
                          <CardDescription>Total number of students enrolled in each course.</CardDescription>
                      </CardHeader>
                      <CardContent>
                          <div className="h-[300px] w-full pl-2">
                              <ChartContainer config={courseEnrollmentChartConfig} className="h-full w-full">
                                  <ResponsiveContainer width="100%" height="100%">
                                  <BarChart data={courseEnrollmentData} margin={{ top: 20, right: 20, left: -10, bottom: 0 }}>
                                      <XAxis dataKey="course" stroke="#888888" fontSize={12} tickLine={false} axisLine={false} />
                                      <YAxis stroke="#888888" fontSize={12} tickLine={false} axisLine={false} />
                                      <ChartTooltip cursor={false} content={<ChartTooltipContent indicator="dot" />} />
                                      <Bar dataKey="enrollments" radius={[4, 4, 0, 0]}>
                                        {courseEnrollmentData.map((entry, index) => (
                                            <Cell key={`cell-${index}`} fill={entry.fill} />
                                        ))}
                                      </Bar>
                                  </BarChart>
                                  </ResponsiveContainer>
                              </ChartContainer>
                          </div>
                      </CardContent>
                    </Card>
                  </>
                )}
            </div>
        </div>
      </main>
    </div>
  );
}
