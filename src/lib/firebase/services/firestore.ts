
'use client';

import { db } from '@/lib/firebase/config';
import { collection, getDocs, writeBatch, doc, getDoc, query, where, limit } from 'firebase/firestore';
import type { User, Course, Event, Transaction, AdminDashboardData, InstructorDashboardData } from '@/types';
import { USERS, COURSES, EVENTS, TRANSACTIONS, SUBSCRIPTIONS } from '../seed';

// --- READ OPERATIONS ---

export async function getUsers(): Promise<User[]> {
    const usersCol = collection(db, 'users');
    const userSnapshot = await getDocs(usersCol);
    return userSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as User));
}

export async function getCourses(): Promise<Course[]> {
    const coursesCol = collection(db, 'courses');
    const courseSnapshot = await getDocs(coursesCol);
    return courseSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Course));
}

export async function getAdminDashboardData(): Promise<AdminDashboardData> {
    const usersSnapshot = await getDocs(collection(db, 'users'));
    const coursesSnapshot = await getDocs(collection(db, 'courses'));
    const eventsSnapshot = await getDocs(collection(db, 'events'));
    const transactionsSnapshot = await getDocs(collection(db, 'transactions'));
    
    const totalUsers = usersSnapshot.size;
    const totalRevenue = transactionsSnapshot.docs.reduce((acc, doc) => acc + doc.data().amount, 0);
    const adminCommission = transactionsSnapshot.docs.reduce((acc, doc) => acc + doc.data().commission, 0);
    
    // In a real app, changes would be calculated against a previous period
    return {
        stats: [
             { title: 'Total Revenue', value: `$${(totalRevenue / 100).toFixed(2)}`, icon: 'DollarSign', change: '+20.1% from last month' },
             { title: 'Admin Commission', value: `$${(adminCommission / 100).toFixed(2)}`, icon: 'DollarSign', change: '+18.3% from last month' },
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

export async function getInstructorDashboardData(instructorId: string): Promise<InstructorDashboardData> {
    const instructorDoc = await getDoc(doc(db, 'users', instructorId));
    if (!instructorDoc.exists()) {
        throw new Error("Instructor not found");
    }

    const qCourses = query(collection(db, 'courses'), where('instructorId', '==', instructorId));
    const coursesSnapshot = await getDocs(qCourses);

    const qTransactions = query(collection(db, 'transactions'), where('instructorId', '==', instructorId));
    const transactionsSnapshot = await getDocs(qTransactions);

    const totalStudents = coursesSnapshot.docs.reduce((acc, doc) => acc + (doc.data().studentCount || 0), 0); // Assuming studentCount is on course doc
    const totalEarnings = transactionsSnapshot.docs.reduce((acc, doc) => acc + doc.data().instructorAmount, 0);

    return {
        instructorName: instructorDoc.data()?.name || 'Instructor',
        stats: [
            { title: 'Active Courses', value: coursesSnapshot.size.toString(), icon: 'BookOpen', change: '+1 this month' },
            { title: 'Total Students', value: totalStudents.toLocaleString(), icon: 'Users', change: '+32 this month' },
            { title: 'Total Earnings', value: `$${(totalEarnings / 100).toFixed(2)}`, icon: 'DollarSign', change: '+15% this month' },
            { title: 'Unread Messages', value: '4', icon: 'MessageSquare', change: 'From Klaus Mueller' },
        ],
        recentStudentActivity: [
            // This would be fetched from an 'activity' collection in a real app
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

export async function getStudentProfileData(studentId: string) {
    const userDocRef = doc(db, "users", studentId);
    const subscriptionsQuery = query(collection(db, "subscriptions"), where("studentId", "==", studentId));

    const userDocSnap = await getDoc(userDocRef);
    const subscriptionsSnap = await getDocs(subscriptionsQuery);

    if (!userDocSnap.exists()) {
        throw new Error("User not found");
    }

    const subscriptions = subscriptionsSnap.docs.map(doc => ({ id: doc.id, ...doc.data() } as Subscription));

    return {
        user: { id: userDocSnap.id, ...userDocSnap.data() } as User,
        subscriptions: subscriptions,
    };
}


// --- WRITE OPERATIONS (SEEDING) ---

/**
 * Seeds the database with initial data.
 * Checks if data already exists to prevent duplicates.
 */
export async function seedDatabase() {
    const batch = writeBatch(db);

    // Check if users collection is empty
    const usersSnapshot = await getDocs(query(collection(db, 'users'), limit(1)));
    if (usersSnapshot.empty) {
        console.log("Seeding users...");
        USERS.forEach(user => {
            const userRef = doc(db, 'users', user.id);
            batch.set(userRef, user);
        });
    } else {
        console.log("Users collection already has data. Skipping seed.");
    }
    
    const coursesSnapshot = await getDocs(query(collection(db, 'courses'), limit(1)));
    if (coursesSnapshot.empty) {
        console.log("Seeding courses...");
        COURSES.forEach(course => {
            const courseRef = doc(db, 'courses', course.id);
            batch.set(courseRef, course);
        });
    } else {
        console.log("Courses collection already has data. Skipping seed.");
    }

    const eventsSnapshot = await getDocs(query(collection(db, 'events'), limit(1)));
    if (eventsSnapshot.empty) {
        console.log("Seeding events...");
        EVENTS.forEach(event => {
            const eventRef = doc(collection(db, 'events'));
            batch.set(eventRef, event);
        });
    } else {
        console.log("Events collection already has data. Skipping seed.");
    }

    const transactionsSnapshot = await getDocs(query(collection(db, 'transactions'), limit(1)));
    if (transactionsSnapshot.empty) {
        console.log("Seeding transactions...");
        TRANSACTIONS.forEach(transaction => {
            const transactionRef = doc(collection(db, 'transactions'));
            batch.set(transactionRef, transaction);
        });
    } else {
        console.log("Transactions collection already has data. Skipping seed.");
    }

    const subscriptionsSnapshot = await getDocs(query(collection(db, 'subscriptions'), limit(1)));
    if (subscriptionsSnapshot.empty) {
        console.log("Seeding subscriptions...");
        SUBSCRIPTIONS.forEach(subscription => {
            const subscriptionRef = doc(db, 'subscriptions', subscription.id);
            batch.set(subscriptionRef, subscription);
        });
    } else {
        console.log("Subscriptions collection already has data. Skipping seed.");
    }


    await batch.commit();
    console.log("Database seeding process completed.");
}
