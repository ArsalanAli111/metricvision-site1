
'use client';

import * as React from 'react';
import ProtectedRoute from '@/components/layout/protected-route';
import { ActivityChart } from '@/components/dashboard/activity-chart';
import { PlatformStats } from '@/components/dashboard/platform-stats';
import { RecentCourses } from '@/components/dashboard/recent-courses';
import { UpcomingSchedule } from '@/components/dashboard/upcoming-schedule';
import { Leaderboard } from '@/components/dashboard/leaderboard';
import { Achievements } from '@/components/dashboard/achievements';


export default function DashboardPage() {
  return (
    <ProtectedRoute allowedRoles={['Student']}>
        <main className="flex-1 p-4 sm:px-6 md:p-8">
            <div className="mx-auto w-full max-w-screen-xl">
            <div className="mb-8">
                <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
                <p className="text-lg text-muted-foreground">Welcome back! Here&apos;s what&apos;s happening.</p>
            </div>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-8 lg:grid-cols-3">
                {/* Column 1 */}
                <div className="grid auto-rows-max items-start gap-6 md:gap-8 lg:col-span-1">
                <ActivityChart />
                <PlatformStats />
                </div>
                {/* Column 2 */}
                <div className="grid auto-rows-max items-start gap-6 md:gap-8 lg:col-span-1">
                <RecentCourses />
                <Achievements />
                </div>
                {/* Column 3 */}
                <div className="grid auto-rows-max items-start gap-6 md:gap-8 lg:col-span-1">
                <UpcomingSchedule />
                <Leaderboard />
                </div>
            </div>
            </div>
        </main>
    </ProtectedRoute>
  );
}
