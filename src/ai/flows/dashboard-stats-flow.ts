
'use server';
/**
 * @fileOverview A flow for fetching admin dashboard statistics.
 * This flow simulates fetching comprehensive data for the admin dashboard.
 */

import type { AdminDashboardData, InstructorDashboardData } from '@/types';
import { db } from '@/lib/firebase/config';
import { collection, getDocs, limit, query, where } from 'firebase/firestore';

// --- Functions to generate dummy data ---

const generateDummyAdminData = (): AdminDashboardData => ({
    stats: [
        { title: 'Total Revenue', value: '$10,250.50', icon: 'DollarSign', change: '+20.1% from last month' },
        { title: 'Admin Commission', value: '$2,050.10', icon: 'DollarSign', change: '+18.3% from last month' },
        { title: 'Total Users', value: '1,250', icon: 'Users', change: '+15% from last month' },
        { title: 'Active Courses', value: '75', icon: 'BookOpen', change: '+5 this month' },
    ],
    recentActivities: [
        { user: { name: 'Klaus Mueller', avatar: 'https://picsum.photos/id/1011/100/100' }, action: 'enrolled in "Advanced Spanish"', time: '2 minutes ago', type: 'enrolled' },
        { user: { name: 'Giulia Rossi', avatar: 'https://picsum.photos/id/1025/100/100' }, action: 'logged in', time: '15 minutes ago', type: 'logged in' },
    ],
    trendingCourses: [
        { title: 'Italian for Travelers', instructor: 'Giulia Rossi', image: 'https://picsum.photos/seed/course4/200/120', imageHint: 'italy coast', change: '+25% this week' },
        { title: 'Japanese N5: Intro to Kanji', instructor: 'Yuki Tanaka', image: 'https://picsum.photos/seed/course5/200/120', imageHint: 'japan temple', change: '+18% this week' },
    ]
});


const generateDummyInstructorData = (instructorId: string): InstructorDashboardData => ({
    instructorName: 'Maria Garcia', // Hardcoded for prototype
    stats: [
        { title: 'Active Courses', value: '4', icon: 'BookOpen', change: '+1 this month' },
        { title: 'Total Students', value: '284', icon: 'Users', change: '+32 this month' },
        { title: 'Total Earnings', value: '$4,850.00', icon: 'DollarSign', change: '+15% this month' },
        { title: 'Unread Messages', value: '3', icon: 'MessageSquare', change: 'From students' },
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
});


export async function getDashboardStats(): Promise<AdminDashboardData> {
    // We will attempt a real Firestore call first.
    try {
        console.log("Attempting to connect to Firestore...");
        const q = query(collection(db, "users"), limit(1));
        const querySnapshot = await getDocs(q);
        console.log(`Firestore connection successful. Found ${querySnapshot.docs.length} user(s).`);
        // If the call succeeds, we still return dummy data for now, but we've proven the connection works.
        return generateDummyAdminData();
    } catch (error) {
        console.error("Firestore connection failed:", error);
        // If it fails, we log the error and fall back to dummy data.
        return generateDummyAdminData();
    }
}


export async function getInstructorDashboardData(instructorId: string): Promise<InstructorDashboardData> {
    // In a real app, this would fetch data from Firestore based on instructorId.
    // We are now returning generated dummy data.
    return generateDummyInstructorData(instructorId);
}
