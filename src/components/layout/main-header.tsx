
'use client';

import { useAuth } from '@/context/auth-context';
import { usePathname } from 'next/navigation';
import { AdminHeader } from './admin-header';
import { InstructorHeader } from './instructor-header';
import { Header } from './header';
import { LandingHeader } from './landing-header';

export function MainHeader() {
  const { user, isLoading } = useAuth();
  const pathname = usePathname();

  // Don't render any header on auth pages
  const isAuthPage = ['/login', '/signup', '/access-denied'].includes(pathname);
  if (isAuthPage) {
    return null;
  }
  
  // Show landing header on the homepage if user is not logged in or auth is loading
  if (!user && pathname === '/') {
    return <LandingHeader />;
  }

  if (isLoading) {
    return null; // or a loading skeleton
  }
  
  if (user?.role === 'Admin') {
    return <AdminHeader />;
  }

  if (user?.role === 'Instructor') {
    return <InstructorHeader />;
  }
  
  if (user?.role === 'Student') {
    return <Header />;
  }

  // Fallback for logged-out users on internal pages (they will be redirected by ProtectedRoute)
  return null;
}
