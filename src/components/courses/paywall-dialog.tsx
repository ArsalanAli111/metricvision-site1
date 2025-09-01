
'use client';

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
import { CreditCard, Lock } from 'lucide-react';

interface PaywallDialogProps {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
  onConfirm: () => void;
  courseTitle: string;
}

export function PaywallDialog({ isOpen, onOpenChange, onConfirm, courseTitle }: PaywallDialogProps) {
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
          <AlertDialogCancel>Maybe Later</AlertDialogCancel>
          <AlertDialogAction onClick={onConfirm} asChild>
            <Button>
                <CreditCard className="mr-2 h-5 w-5" />
                Pay Now
            </Button>
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
