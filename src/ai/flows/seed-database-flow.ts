'use server';
/**
 * @fileOverview A flow for seeding the Firestore database with initial data.
 * This flow populates the database with sample users, courses, and other
 * related documents to provide a realistic development environment.
 */
import {ai} from '@/ai/genkit';
import admin from 'firebase-admin';
import {
  USERS,
  COURSES,
  EVENTS,
  SUBSCRIPTIONS,
  TRANSACTIONS,
} from '@/lib/firebase/seed';
import type { SeedDatabaseOutput } from '@/types';
import { SeedDatabaseOutputSchema } from '@/types';

// Initialize Firebase Admin SDK if not already initialized
if (admin.apps.length === 0) {
  admin.initializeApp({
    credential: admin.credential.applicationDefault(),
  });
}
const adminDb = admin.firestore();


export async function seedDatabase(): Promise<SeedDatabaseOutput> {
  return seedDatabaseFlow();
}

const seedDatabaseFlow = ai.defineFlow(
  {
    name: 'seedDatabaseFlow',
    outputSchema: SeedDatabaseOutputSchema,
  },
  async () => {
    console.log('Starting database seed with Admin SDK...');
    const batch = adminDb.batch();

    // Seed Users
    USERS.forEach(user => {
      const userRef = adminDb.collection('users').doc(user.id);
      batch.set(userRef, user);
    });

    // Seed Courses
    COURSES.forEach(course => {
      const courseRef = adminDb.collection('courses').doc(course.id);
      batch.set(courseRef, course);
    });

    // Seed Events
    EVENTS.forEach(event => {
      const eventRef = adminDb.collection('events').doc(event.id);
      batch.set(eventRef, event);
    });

    // Seed Subscriptions
    SUBSCRIPTIONS.forEach(sub => {
      const subRef = adminDb.collection('subscriptions').doc(sub.id);
      batch.set(subRef, sub);
    });

    // Seed Transactions
    TRANSACTIONS.forEach(txn => {
      const txnRef = adminDb.collection('transactions').doc(txn.id);
      batch.set(txnRef, txn);
    });

    try {
      await batch.commit();
      const result = {
        message: 'Database seeded successfully!',
        userCount: USERS.length,
        courseCount: COURSES.length,
        eventCount: EVENTS.length,
        subscriptionCount: SUBSCRIPTIONS.length,
        transactionCount: TRANSACTIONS.length,
      };
      console.log('Database seeded successfully:', result);
      return result;
    } catch (error) {
      console.error('Error seeding database with Admin SDK:', error);
      throw new Error('Failed to seed database.');
    }
  }
);
