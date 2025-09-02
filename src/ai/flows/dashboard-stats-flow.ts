
'use server';
/**
 * @fileOverview A flow for fetching admin dashboard statistics.
 * This flow simulates fetching comprehensive data for the admin dashboard.
 */

import { ai } from '@/ai/genkit';
import { z } from 'zod';
import { collection, getDocs, getCountFromServer, query, where } from 'firebase/firestore';
import { db } from '@/lib/firebase/config';
import type { AdminDashboardData, InstructorDashboardData } from '@/types';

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
    const usersCol = collection(db, 'users');
    const coursesCol = collection(db, 'courses');
    const transactionsCol = collection(db, 'transactions');

    const [usersCountSnapshot, coursesCountSnapshot, transactionsSnapshot] = await Promise.all([
        getCountFromServer(usersCol),
        getCountFromServer(coursesCol),
        getDocs(transactionsCol)
    ]);
    
    const totalUsers = usersCountSnapshot.data().count;
    const totalCourses = coursesCountSnapshot.data().count;
    const totalRevenue = transactionsSnapshot.docs.reduce((acc, doc) => acc + doc.data().amount, 0);
    const adminCommission = transactionsSnapshot.docs.reduce((acc, doc) => acc + doc.data().commission, 0);
    
    // In a real app, changes would be calculated against a previous period
    return {
        stats: [
             { title: 'Total Revenue', value: `$${(totalRevenue).toFixed(2)}`, icon: 'DollarSign', change: '+20.1% from last month' },
             { title: 'Admin Commission', value: `$${(adminCommission).toFixed(2)}`, icon: 'DollarSign', change: '+18.3% from last month' },
             { title: 'Total Users', value: totalUsers.toLocaleString(), icon: 'Users', change: `+15% from last month` },
             { title: 'Active Courses', value: totalCourses.toLocaleString(), icon: 'BookOpen', change: '+5 this month' },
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


export async function getInstructorDashboardData(instructorId: string): Promise<InstructorDashboardData> {
    const coursesQuery = query(collection(db, 'courses'), where('instructorId', '==', instructorId));
    const transactionsQuery = query(collection(db, 'transactions'), where('instructorId', '==', instructorId));
    const enrollmentsQuery = query(collection(db, 'subscriptions'), where('instructorId', '==', instructorId));
    const messagesQuery = query(collection(db, 'conversations'), where('participantEmails', 'array-contains', instructorId), where('unreadCount', '>', 0));

    const [
        coursesCountSnapshot, 
        transactionsSnapshot, 
        enrollmentsCountSnapshot,
        messagesSnapshot
    ] = await Promise.all([
        getCountFromServer(coursesQuery),
        getDocs(transactionsQuery),
        getCountFromServer(enrollmentsQuery),
        getDocs(messagesQuery)
    ]);
    
    const totalCourses = coursesCountSnapshot.data().count;
    const totalStudents = enrollmentsCountSnapshot.data().count;
    const unreadMessages = messagesSnapshot.size;

    const totalEarnings = transactionsSnapshot.docs.reduce((acc, doc) => acc + doc.data().instructorAmount, 0);

    return {
        instructorName: 'Instructor', // In a real app, fetch the instructor's name
        stats: [
            { title: 'Active Courses', value: totalCourses.toString(), icon: 'BookOpen', change: '+1 this month' },
            { title: 'Total Students', value: totalStudents.toLocaleString(), icon: 'Users', change: '+32 this month' },
            { title: 'Total Earnings', value: `$${(totalEarnings).toFixed(2)}`, icon: 'DollarSign', change: '+15% this month' },
            { title: 'Unread Messages', value: unreadMessages.toString(), icon: 'MessageSquare', change: 'From students' },
        ],
        recentStudentActivity: [
             { student: { name: 'Olivia Martin', avatar: 'https://i.pravatar.cc/150?u=a042581f4e29026704d' }, action: 'completed "Lesson 5: Subjunctive Tense"', course: 'Advanced Spanish', progress: 80, time: '15 minutes ago' },
             { student: { name: 'Yuki Tanaka', avatar: 'https://picsum.photos/id/1035/100/100' }, action: 'scored 95% on "Kanji Quiz 1"', course: 'Japanese N5', progress: 30, time: '1 hour ago' },
        ],
        upcomingClasses: [
            { time: '12:00 PM Today', course: 'Advanced Spanish Practice', type: 'Group Session' },
            { time: '2:30 PM Tomorrow', course: 'Beginner French Review', type: '1-on-1' },
        ],
        coursePerformance: { avgCompletion: 82, avgScore: 88, engagement: 'High' }
    };
}
