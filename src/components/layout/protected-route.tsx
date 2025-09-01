
'use client';

import React, { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/auth-context';
import { Skeleton } from '../ui/skeleton';

interface ProtectedRouteProps {
  children: React.ReactNode;
  allowedRoles: string[];
}

export default function ProtectedRoute({ children, allowedRoles }: ProtectedRouteProps) {
  const { user, isLoading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (isLoading) {
      return; // Wait for the auth state to be determined
    }

    if (!user) {
      // If no user, redirect to login
      router.replace('/login');
      return;
    }

    if (!allowedRoles.includes(user.role)) {
      // If user role is not allowed, redirect to access denied
      router.replace('/access-denied');
    }
  }, [user, isLoading, router, allowedRoles]);

  // While loading or if user is not authorized yet, show a loading state
  if (isLoading || !user || !allowedRoles.includes(user.role)) {
    return (
        <div className="flex flex-col min-h-screen p-8">
            <Skeleton className="h-16 w-full rounded-2xl mb-8" />
            <div className="flex-1">
                <Skeleton className="h-full w-full rounded-2xl" />
            </div>
        </div>
    );
  }

  // If user is authenticated and authorized, render the children
  return <>{children}</>;
}
