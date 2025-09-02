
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
import { useAuth } from '@/context/auth-context';
import { createSubscription } from '@/lib/firebase/services/subscriptions';

interface PaywallDialogProps {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
  onConfirm: (subscription: Subscription) => void;
  courseTitle: string;
  courseId: string;
  instructorId: string;
}

export function PaywallDialog({ isOpen, onOpenChange, onConfirm, courseTitle, courseId, instructorId }: PaywallDialogProps) {
  const [isProcessing, setIsProcessing] = React.useState(false);
  const { toast } = useToast();
  const { user } = useAuth();

  const handlePayNow = async () => {
    if (!user) {
        toast({ title: "Not Authenticated", description: "You must be logged in to make a purchase.", variant: "destructive"});
        return;
    }

    if (!instructorId) {
        toast({ title: "Error", description: "Cannot process payment without a valid instructor.", variant: "destructive"});
        return;
    }

    setIsProcessing(true);
    toast({
        title: 'Processing Payment...',
        description: 'Please wait while we prepare your secure checkout session.',
    });

    try {
        await new Promise(resolve => setTimeout(resolve, 2500));

        const newSubscriptionData = {
            studentId: user.email,
            courseId: courseId,
            instructorId: instructorId,
            courseName: courseTitle,
            courseImage: `https://picsum.photos/seed/${courseId}/150/100`, // Placeholder image
            amount: 50, // Example amount
            paymentMethod: 'Stripe' as const,
        };

        const newSubscription = await createSubscription(newSubscriptionData);
        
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
            description: 'Could not process your payment. Please try again later.',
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
                        Pay Now ($50)
                    </>
                )}
            </Button>
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
