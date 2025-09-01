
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

interface PaywallDialogProps {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
  onConfirm: () => void;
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
        // const response = await fetch('/api/payments/initiate', {
        //   method: 'POST',
        //   headers: { 
        //       'Content-Type': 'application/json',
        //       // Include the authentication token
        //       'Authorization': `Bearer ${localStorage.getItem('authToken')}` 
        //   },
        //   body: JSON.stringify({ courseId }),
        // });
        // if (!response.ok) {
        //   throw new Error('Failed to initiate payment.');
        // }
        // const { checkoutUrl } = await response.json();
        // window.location.href = checkoutUrl; // Redirect to payment gateway

        // --- SIMULATION FOR PROTOTYPE ---
        // We'll simulate the process with a delay.
        await new Promise(resolve => setTimeout(resolve, 2000));

        console.log('Simulating successful payment initiation for courseId:', courseId);

        // After the simulated payment gateway process, we call onConfirm to unlock the course.
        // In a real app, the user would be redirected back to a success page,
        // and the app state would be updated based on the successful webhook verification.
        onConfirm();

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
            <Button disabled={isProcessing}>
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
