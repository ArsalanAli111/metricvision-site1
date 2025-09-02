
'use server';
/**
 * @fileOverview A flow for fetching admin dashboard statistics.
 * This flow simulates fetching comprehensive data for the admin dashboard.
 */

import { ai } from '@/ai/genkit';
import { z } from 'zod';
import { collection, getDocs } from 'firebase/firestore';
import { db } from '@/lib/firebase/config';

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
    const usersSnapshot = await getDocs(collection(db, 'users'));
    const coursesSnapshot = await getDocs(collection(db, 'courses'));
    const transactionsSnapshot = await getDocs(collection(db, 'transactions'));
    
    const totalUsers = usersSnapshot.size;
    const totalRevenue = transactionsSnapshot.docs.reduce((acc, doc) => acc + doc.data().amount, 0);
    const adminCommission = transactionsSnapshot.docs.reduce((acc, doc) => acc + doc.data().commission, 0);
    
    // In a real app, changes would be calculated against a previous period
    return {
        stats: [
             { title: 'Total Revenue', value: `$${(totalRevenue).toFixed(2)}`, icon: 'DollarSign', change: '+20.1% from last month' },
             { title: 'Admin Commission', value: `$${(adminCommission).toFixed(2)}`, icon: 'DollarSign', change: '+18.3% from last month' },
             { title: 'Total Users', value: totalUsers.toLocaleString(), icon: 'Users', change: `+15% from last month` },
             { title: 'Active Courses', value: coursesSnapshot.size.toLocaleString(), icon: 'BookOpen', change: '+5 this month' },
        ],
        // This data would be more dynamic in a real app
        recentActivities: [
            { user: { name: 'Klaus Mueller', avatar: 'https://picsum.photos/id/1011/100/100' }, action: 'enrolled in "Advanced Spanish"', time: '2 minutes ago', type: 'enrolled' },
            { user: { name: 'Giulia Rossi', avatar: 'https://picsum.photos/id/1025/100/100' }, action: 'logged in', time: '15 minutes ago', type: 'logged in' },
        ],
        trendingCourses: [
            { title: 'Italian for Travelers', instructor: 'Giulia Rossi', image: 'https://picsum.photos/seed/course4/200/120', imageHint: 'italy coast', change: '+25% this week' },
            { title: 'Japanese N5: Intro to Kanji', instructor: 'Yuki Tanaka', image: 'https://picsum.photos/seed/course5/200/120', imageHint: 'japan temple', change: '+18% this week' },
        ]
    };
}
