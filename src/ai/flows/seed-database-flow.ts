
'use server';
/**
 * @fileOverview A flow for seeding the Firestore database with initial data.
 * This flow populates the database with sample users, courses, and other
 * related documents to provide a realistic development environment.
 */
import {ai} from '@/ai/genkit';
import {z} from 'zod';
import {db} from '@/lib/firebase/config';
import {collection, writeBatch, doc} from 'firebase/firestore';
import {
  USERS,
  COURSES,
  EVENTS,
  SUBSCRIPTIONS,
  TRANSACTIONS,
} from '@/lib/firebase/seed';

export const SeedDatabaseOutputSchema = z.object({
  message: z.string(),
  userCount: z.number(),
  courseCount: z.number(),
  eventCount: z.number(),
  subscriptionCount: z.number(),
  transactionCount: z.number(),
});
export type SeedDatabaseOutput = z.infer<typeof SeedDatabaseOutputSchema>;

export async function seedDatabase(): Promise<SeedDatabaseOutput> {
  return seedDatabaseFlow();
}

const seedDatabaseFlow = ai.defineFlow(
  {
    name: 'seedDatabaseFlow',
    outputSchema: SeedDatabaseOutputSchema,
  },
  async () => {
    console.log('Starting database seed...');
    const batch = writeBatch(db);

    // Seed Users
    USERS.forEach(user => {
      const userRef = doc(db, 'users', user.id);
      batch.set(userRef, user);
    });

    // Seed Courses
    COURSES.forEach(course => {
      const courseRef = doc(db, 'courses', course.id);
      batch.set(courseRef, course);
    });

    // Seed Events
    EVENTS.forEach(event => {
      const eventRef = doc(db, 'events', event.id);
      batch.set(eventRef, event);
    });

    // Seed Subscriptions
    SUBSCRIPTIONS.forEach(sub => {
      const subRef = doc(db, 'subscriptions', sub.id);
      batch.set(subRef, sub);
    });

    // Seed Transactions
    TRANSACTIONS.forEach(txn => {
      const txnRef = doc(db, 'transactions', txn.id);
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
      console.error('Error seeding database:', error);
      throw new Error('Failed to seed database.');
    }
  }
);
