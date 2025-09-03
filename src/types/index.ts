
import type { LucideIcon } from 'lucide-react';
import { z } from 'zod';

export interface User {
  id: string; // email also used as id
  email: string;
  name: string;
  avatar: string;
  role: 'Student' | 'Instructor' | 'Admin';
  status: 'Active' | 'Inactive' | 'Rejected'; // Mainly for instructors
  lastLogin: string;
}

export interface Course {
    id: string;
    title: string;
    description: string;
    instructorId: string;
    instructorName: string;
    level: 'Beginner' | 'Intermediate' | 'Advanced';
    category: string;
    duration: string; // e.g. "8 Weeks"
    price: number; // price in dollars
    image: string;
    imageHint: string;
    status: 'Published' | 'Draft' | 'Archived';
    isFree: boolean;
}

export interface Enrollment {
    enrollmentId: string;
    userId: string;
    courseId: string;
    enrolledAt: string; // ISO timestamp
    status: 'active' | 'completed' | 'dropped';
}

export interface Event {
    id: string;
    title: string;
    description: string;
    date: string; // ISO string
    time: string;
    location: string;
    instructorId: string;
    maxParticipants: number;
    status: 'Upcoming' | 'Completed' | 'Cancelled';
}

export interface Transaction {
    id: string;
    studentId: string;
    instructorId: string;
    courseId: string;
    amount: number; // in dollars
    commission: number; // in dollars
    instructorAmount: number; // in dollars
    paymentMethod: 'Stripe' | 'JazzCash' | 'EasyPaisa' | 'Free';
    status: 'succeeded' | 'pending' | 'failed';
    timestamp: string; // ISO string
}

export interface Subscription {
  id: string;
  courseId: string;
  studentId: string;
  instructorId: string;
  courseName: string;
  courseImage: string;
  status: 'active' | 'expired' | 'cancelled';
  startDate: string;
  endDate: string;
  paymentId: string | null;
  amount: number; // in dollars
  paymentMethod: 'Stripe' | 'JazzCash' | 'EasyPaisa' | 'Free';
}

// ---- DASHBOARD-SPECIFIC TYPES ----

// Data for Admin Dashboard Stats Cards
export interface DashboardStat {
  title: string;
  value: string;
  icon: string; // LucideIcon name as a string
  change: string;
}

// Data for Admin Dashboard Recent Activities
export interface RecentActivity {
  user: { name: string; avatar: string; };
  action: string;
  time: string;
  type: string; // key for mapping to an icon
}

// Data for Admin Dashboard Trending Courses
export interface TrendingCourse {
    title: string;
    instructor: string;
    image: string;
    imageHint: string;
    change: string;
}

// Combined data structure for the Admin Dashboard
export interface AdminDashboardData {
    stats: DashboardStat[];
    recentActivities: RecentActivity[];
    trendingCourses: TrendingCourse[];
}


// Data for Instructor Dashboard
export interface InstructorDashboardData {
    instructorName: string;
    stats: DashboardStat[];
    recentStudentActivity: {
        student: { name: string; avatar: string; };
        action: string;
        course: string;
        progress: number;
        time: string;
    }[];
    upcomingClasses: {
        time: string;
        course: string;
        type: string;
    }[];
    coursePerformance: {
        avgCompletion: number;
        avgScore: number;
        engagement: 'High' | 'Medium' | 'Low';
    };
}

// ---- GENKIT FLOW SCHEMAS ----

export const SeedDatabaseOutputSchema = z.object({
  message: z.string(),
  userCount: z.number(),
  courseCount: z.number(),
  eventCount: z.number(),
  subscriptionCount: z.number(),
  transactionCount: z.number(),
});
export type SeedDatabaseOutput = z.infer<typeof SeedDatabaseOutputSchema>;
