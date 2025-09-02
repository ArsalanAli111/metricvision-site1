

import { db } from '@/lib/firebase/config';
import { collection, addDoc, serverTimestamp, doc, updateDoc, setDoc } from 'firebase/firestore';
import { format, addDays } from 'date-fns';
import type { Subscription } from '@/types';

const COMMISSION_RATE = 0.20; // 20%

/**
 * Creates a new subscription and a corresponding transaction in Firestore.
 * @param data - The data needed to create the subscription.
 * @returns The newly created subscription object.
 */
export async function createSubscription(data: {
    studentId: string;
    courseId: string;
    instructorId: string;
    courseName: string;
    courseImage: string;
    amount: number; // Amount in dollars
    paymentMethod: 'Stripe' | 'JazzCash' | 'EasyPaisa' | 'Free';
}): Promise<Subscription> {
    
    // 1. Create the transaction document
    const transactionRef = doc(collection(db, "transactions"));
    await setDoc(transactionRef, {
        studentId: data.studentId,
        instructorId: data.instructorId,
        courseId: data.courseId,
        amount: data.amount,
        commission: data.amount * COMMISSION_RATE,
        instructorAmount: data.amount * (1 - COMMISSION_RATE),
        paymentMethod: data.paymentMethod,
        status: 'succeeded',
        timestamp: serverTimestamp(),
    });

    // 2. Create the subscription document
    const today = new Date();
    const subscriptionData: Omit<Subscription, 'id'> = {
        studentId: data.studentId,
        courseId: data.courseId,
        instructorId: data.instructorId,
        courseName: data.courseName,
        courseImage: data.courseImage,
        status: 'active' as const,
        startDate: format(today, 'yyyy-MM-dd'),
        endDate: format(addDays(today, 90), 'yyyy-MM-dd'), // 90-day access
        paymentId: transactionRef.id,
        amount: data.amount,
        paymentMethod: data.paymentMethod,
    };
    const subscriptionRef = doc(collection(db, "subscriptions"));
    await setDoc(subscriptionRef, subscriptionData);

    return {
        id: subscriptionRef.id,
        ...subscriptionData
    };
}


/**
 * Cancels a subscription by setting its status to 'cancelled'.
 * @param subscriptionId - The ID of the subscription to cancel.
 */
export async function cancelSubscription(subscriptionId: string) {
    const subRef = doc(db, 'subscriptions', subscriptionId);
    await updateDoc(subRef, { status: 'cancelled' });
}

/**
 * Renews a subscription by setting its status to 'active' and extending the end date.
 * This is a simplified renewal, a real app would create a new transaction.
 * @param subscriptionId - The ID of the subscription to renew.
 */
export async function renewSubscription(subscriptionId: string) {
    const subRef = doc(db, 'subscriptions', subscriptionId);
    const newEndDate = format(addDays(new Date(), 90), 'yyyy-MM-dd');
    await updateDoc(subRef, { 
        status: 'active',
        endDate: newEndDate,
        // In a real app, you'd also create a new transaction record here.
    });
}

    