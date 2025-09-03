
'use client';

import { useAuth } from '@/context/auth-context';
import { usePathname } from 'next/navigation';
import { AdminHeader } from './admin-header';
import { InstructorHeader } from './instructor-header';
import { Header } from './header'; // This is the Student Header
import { LandingHeader } from './landing-header';
import { Skeleton } from '../ui/skeleton';

export function MainHeader() {
  const { user, isLoading } = useAuth();
  const pathname = usePathname();

  const isAuthPage = ['/login', '/signup'].includes(pathname);
  if (isAuthPage) {
    return null;
  }
  
  if (isLoading) {
    return (
        <div className="w-full px-4 pt-4 sm:px-6 md:px-8">
            <header className="sticky top-4 z-30 mx-auto flex h-16 w-full max-w-screen-xl items-center gap-4 rounded-2xl border bg-card px-4 shadow-sm md:px-6">
                 <Skeleton className="h-8 w-8" />
                 <Skeleton className="h-6 w-32" />
                 <div className="flex-1" />
                 <Skeleton className="h-8 w-20" />
                 <Skeleton className="h-8 w-20" />
            </header>
        </div>
    );
  }
  
  // If a user is logged in, always show their role-specific header.
  if (user) {
    switch (user.role) {
      case 'Admin':
        return <AdminHeader />;
      case 'Instructor':
        return <InstructorHeader />;
      case 'Student':
        return <Header />;
      default:
        // Fallback for an unknown role, though unlikely
        return <LandingHeader />;
    }
  }

  // If no user is logged in, show the public landing page header.
  return <LandingHeader />;
}
