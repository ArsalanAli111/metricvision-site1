
'use client';

import { useAuth } from '@/context/auth-context';
import { useRouter } from 'next/navigation';
import React from 'react';
import { Skeleton } from '@/components/ui/skeleton';

export default function HomePage() {
  const { user, isLoading } = useAuth();
  const router = useRouter();

  React.useEffect(() => {
    if (!isLoading) {
      if (user) {
        // Redirect to the appropriate dashboard based on role
        const destination = user.role === 'Admin' ? '/admin/dashboard' : user.role === 'Instructor' ? '/instructor/dashboard' : '/student/dashboard';
        router.replace(destination);
      } else {
        // If no user, redirect to login
        router.replace('/login');
      }
    }
  }, [user, isLoading, router]);
  
  // Render a loading state to prevent flash of unstyled content
  return (
     <div className="flex flex-col min-h-screen p-8">
        <Skeleton className="h-16 w-full rounded-2xl mb-8" />
        <div className="flex-1">
            <Skeleton className="h-full w-full rounded-2xl" />
        </div>
    </div>
  );
}
