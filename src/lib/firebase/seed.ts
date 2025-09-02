
import type { User, Course, Event, Transaction, Subscription } from "@/types";
import { format, addDays } from "date-fns";

export const USERS: User[] = [
    { id: 'admin@example.com', name: 'Admin User', role: 'Admin', status: 'Active', avatar: 'https://i.pravatar.cc/150?u=admin', lastLogin: new Date().toISOString() },
    { id: 'instructor1@example.com', name: 'Maria Garcia', role: 'Instructor', status: 'Active', avatar: 'https://picsum.photos/id/1027/100/100', lastLogin: new Date().toISOString() },
    { id: 'instructor2@example.com', name: 'Jean Dupont', role: 'Instructor', status: 'Active', avatar: 'https://picsum.photos/id/1005/100/100', lastLogin: new Date().toISOString() },
    { id: 'student1@example.com', name: 'Olivia Martin', role: 'Student', status: 'Active', avatar: 'https://i.pravatar.cc/150?u=a042581f4e29026704d', lastLogin: new Date().toISOString() },
    { id: 'student2@example.com', name: 'Klaus Mueller', role: 'Student', status: 'Active', avatar: 'https://picsum.photos/id/1011/100/100', lastLogin: new Date().toISOString() },
];

export const COURSES: Course[] = [
    { id: 'course_1', title: 'Advanced Spanish', description: 'Master the subjunctive mood and advanced grammar.', instructorId: 'instructor1@example.com', instructorName: 'Maria Garcia', level: 'Advanced', category: 'Grammar', duration: '8 Weeks', price: 5000, image: 'https://picsum.photos/seed/course1/600/400', imageHint: 'spain architecture', status: 'Published', isFree: false },
    { id: 'course_2', title: 'Beginner French', description: 'Learn the fundamentals of the French language.', instructorId: 'instructor2@example.com', instructorName: 'Jean Dupont', level: 'Beginner', category: 'Conversation', duration: '6 Weeks', price: 4000, image: 'https://picsum.photos/seed/course2/600/400', imageHint: 'paris eiffel tower', status: 'Published', isFree: false },
    { id: 'course_3', title: 'Free Italian Greetings', description: 'A free mini-course on basic Italian greetings.', instructorId: 'instructor2@example.com', instructorName: 'Jean Dupont', level: 'Beginner', category: 'Conversation', duration: '1 Week', price: 0, image: 'https://picsum.photos/seed/course3/600/400', imageHint: 'italy street', status: 'Published', isFree: true },
];

export const EVENTS: Event[] = [
    { id: 'event_1', title: 'Spanish B2 Practice', description: 'Group practice session.', date: new Date().toISOString(), time: '12:00 PM', location: 'Online', instructorId: 'instructor1@example.com', maxParticipants: 20, status: 'Upcoming' },
    { id: 'event_2', title: 'French A1 Review', description: 'Review session for beginners.', date: addDays(new Date(), 1).toISOString(), time: '2:30 PM', location: 'Online', instructorId: 'instructor2@example.com', maxParticipants: 15, status: 'Upcoming' },
];

export const SUBSCRIPTIONS: Subscription[] = [
    { id: 'sub_1', studentId: 'student1@example.com', courseId: 'course_1', instructorId: 'instructor1@example.com', courseName: 'Advanced Spanish', courseImage: 'https://picsum.photos/seed/course1/150/100', status: 'active', startDate: format(new Date(), 'yyyy-MM-dd'), endDate: format(addDays(new Date(), 90), 'yyyy-MM-dd'), paymentId: 'txn_123', amount: 5000, paymentMethod: 'Stripe' },
    { id: 'sub_2', studentId: 'student2@example.com', courseId: 'course_2', instructorId: 'instructor2@example.com', courseName: 'Beginner French', courseImage: 'https://picsum.photos/seed/course2/150/100', status: 'active', startDate: format(new Date(), 'yyyy-MM-dd'), endDate: format(addDays(new Date(), 90), 'yyyy-MM-dd'), paymentId: 'txn_456', amount: 4000, paymentMethod: 'Stripe' },
];

export const TRANSACTIONS: Omit<Transaction, 'id'>[] = [
    { studentId: 'student1@example.com', instructorId: 'instructor1@example.com', courseId: 'course_1', amount: 5000, commission: 1000, instructorAmount: 4000, paymentMethod: 'Stripe', status: 'succeeded', timestamp: new Date().toISOString() },
    { studentId: 'student2@example.com', instructorId: 'instructor2@example.com', courseId: 'course_2', amount: 4000, commission: 800, instructorAmount: 3200, paymentMethod: 'Stripe', status: 'succeeded', timestamp: new Date().toISOString() },
];
