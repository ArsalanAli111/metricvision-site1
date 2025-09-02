
'use client';

import * as React from 'react';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { CreditCard, Lock, Loader2 } from 'lucide-react';
import type { Subscription } from '@/types';
import { addDays, format } from 'date-fns';

interface PaywallDialogProps {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
  onConfirm: (subscription: Subscription) => void;
  courseTitle: string;
  courseId: string;
}

export function PaywallDialog({ isOpen, onOpenChange, onConfirm, courseTitle, courseId }: PaywallDialogProps) {
  const [isProcessing, setIsProcessing] = React.useState(false);
  const { toast } = useToast();

  const handlePayNow = async () => {
    setIsProcessing(true);
    toast({
        title: 'Redirecting to Payment',
        description: 'Please wait while we prepare your secure checkout session.',
    });

    try {
        // --- REAL-WORLD API CALL ---
        // In a real application, you would make a secure API call to your backend here.
        // This call would create a payment session and return a URL to redirect the user.
        // const response = await fetch('/api/payments/initiate', {
        //   method: 'POST',
        //   headers: { 'Authorization': `Bearer ${token}` },
        //   body: JSON.stringify({ courseId }),
        // });
        // const { checkoutUrl } = await response.json();
        // window.location.href = checkoutUrl;

        // --- SIMULATION FOR PROTOTYPE ---
        // This section simulates the entire backend flow:
        // 1. Payment gateway processing.
        // 2. Webhook call from gateway to our backend.
        // 3. Backend verifies payment and creates a subscription in Firestore.
        // 4. The new subscription data is returned to the frontend.
        await new Promise(resolve => setTimeout(resolve, 2500));

        // Simulate creating a new subscription object, as the backend would.
        const today = new Date();
        const newSubscription: Subscription = {
            id: `sub_${Date.now()}`,
            courseId: courseId,
            courseName: courseTitle,
            courseImage: `https://picsum.photos/seed/${courseId}/150/100`, // Placeholder image
            status: 'active',
            startDate: format(today, 'yyyy-MM-dd'),
            endDate: format(addDays(today, 90), 'yyyy-MM-dd'), // Assume 90-day access
            paymentId: `txn_${Math.random().toString(36).substring(2, 15)}`,
            amount: '5000 PKR',
            paymentMethod: 'Stripe',
        };

        console.log('Simulating successful payment and subscription creation for courseId:', courseId, newSubscription);
        toast({
            title: 'Payment Successful!',
            description: `You now have full access to "${courseTitle}".`
        });

        // Pass the new subscription data back to the course page to unlock content.
        onConfirm(newSubscription);

    } catch (error) {
        console.error(error);
        toast({
            title: 'Payment Error',
            description: 'Could not connect to the payment gateway. Please try again later.',
            variant: 'destructive',
        });
    } finally {
        setIsProcessing(false);
    }
  };

  return (
    <AlertDialog open={isOpen} onOpenChange={onOpenChange}>
      <AlertDialogContent>
        <AlertDialogHeader>
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-primary/10 text-primary mb-4">
                <Lock className="h-8 w-8" />
            </div>
          <AlertDialogTitle className="text-center text-2xl">Unlock Full Course Access</AlertDialogTitle>
          <AlertDialogDescription className="text-center text-md">
            You have finished all the free preview lessons for <span className="font-semibold text-foreground">&quot;{courseTitle}&quot;</span>. Purchase the course to continue learning and unlock all materials.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter className="flex-col sm:flex-row gap-2 mt-4">
          <AlertDialogCancel disabled={isProcessing}>Maybe Later</AlertDialogCancel>
          <AlertDialogAction onClick={handlePayNow} asChild>
            <Button disabled={isProcessing} className="w-[140px]">
                {isProcessing ? (
                    <>
                        <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                        Processing...
                    </>
                ) : (
                    <>
                        <CreditCard className="mr-2 h-5 w-5" />
                        Pay Now
                    </>
                )}
            </Button>
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
