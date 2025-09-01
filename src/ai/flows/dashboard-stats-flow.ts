
'use server';
/**
 * @fileOverview A flow for fetching admin dashboard statistics.
 * This flow simulates fetching comprehensive data for the admin dashboard.
 */

import { ai } from '@/ai/genkit';
import { z } from 'zod';

// --- Schema for individual stats cards ---
const DashboardStatSchema = z.object({
  title: z.string().describe('The title of the statistic (e.g., "Total Users").'),
  value: z.string().describe('The current value of the statistic (e.g., "1,250").'),
  icon: z.string().describe('The name of the lucide-react icon to display.'),
  change: z.string().describe('The change from the previous period (e.g., "+12.5%").'),
});

// --- Schema for recent activities ---
const RecentActivitySchema = z.object({
    user: z.object({
        name: z.string().describe("User's full name"),
        avatar: z.string().url().describe("URL for the user's avatar image"),
    }),
    action: z.string().describe("The action the user performed."),
    time: z.string().describe("A human-readable time string (e.g., '2 minutes ago')."),
    type: z.string().describe("A key for mapping to an icon (e.g., 'enrolled')."),
});

// --- Schema for trending courses ---
const TrendingCourseSchema = z.object({
    title: z.string().describe("The title of the course."),
    instructor: z.string().describe("The name of the course instructor."),
    image: z.string().url().describe("URL for the course's thumbnail image."),
    imageHint: z.string().describe("A hint for AI image generation."),
    change: z.string().describe("The change in popularity (e.g., '+25% this week')."),
});


// --- Combined output schema for the entire dashboard ---
const AdminDashboardOutputSchema = z.object({
    stats: z.array(DashboardStatSchema),
    recentActivities: z.array(RecentActivitySchema),
    trendingCourses: z.array(TrendingCourseSchema),
});
export type AdminDashboardData = z.infer<typeof AdminDashboardOutputSchema>;


export async function getDashboardStats(): Promise<AdminDashboardData> {
    // In a real application, this would make a secure call to your backend API.
    // For now, it calls a Genkit flow that returns mock data.
    return getAdminDashboardDataFlow();
}

const getAdminDashboardDataFlow = ai.defineFlow(
  {
    name: 'getAdminDashboardDataFlow',
    outputSchema: AdminDashboardOutputSchema,
  },
  async (): Promise<AdminDashboardData> => {
    // Simulate a network delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Simulate fetching data from various database tables and calculating changes.
    const totalUsers = 1250;
    const prevTotalUsers = 1111;
    const userChange = (((totalUsers - prevTotalUsers) / prevTotalUsers) * 100).toFixed(1);

    return {
      stats: [
        {
          title: 'Total Users',
          value: totalUsers.toLocaleString(),
          icon: 'Users',
          change: `+${userChange}% from last month`,
        },
        {
          title: 'Active Courses',
          value: '48',
          icon: 'BookOpen',
          change: '+5 this month',
        },
        {
          title: 'Upcoming Events',
          value: '12',
          icon: 'Calendar',
          change: 'Next: Spanish B2',
        },
        {
          title: 'Support Queries',
          value: '6',
          icon: 'MessageSquare',
          change: '+3 new',
        },
      ],
      recentActivities: [
        {
            user: { name: 'Klaus Mueller', avatar: 'https://picsum.photos/id/1011/100/100' },
            action: 'enrolled in "Advanced Spanish"',
            time: '2 minutes ago',
            type: 'enrolled',
        },
        {
            user: { name: 'Giulia Rossi', avatar: 'https://picsum.photos/id/1025/100/100' },
            action: 'logged in',
            time: '15 minutes ago',
            type: 'logged in',
        },
        {
            user: { name: 'Yuki Tanaka', avatar: 'https://picsum.photos/id/1035/100/100' },
            action: 'submitted a support query',
            time: '1 hour ago',
            type: 'support_query',
        },
        {
            user: { name: 'Jean Dupont', avatar: 'https://picsum.photos/id/1005/100/100' },
            action: 'completed "Beginner French"',
            time: '3 hours ago',
            type: 'completed',
        },
      ],
      trendingCourses: [
         {
            title: 'Italian for Travelers',
            instructor: 'Giulia Rossi',
            image: 'https://picsum.photos/seed/course4/200/120',
            imageHint: 'italy coast',
            change: '+25% this week'
        },
        {
            title: 'Japanese N5: Intro to Kanji',
            instructor: 'Yuki Tanaka',
            image: 'https://picsum.photos/seed/course5/200/120',
            imageHint: 'japan temple',
            change: '+18% this week'
        }
      ]
    };
  }
);

    