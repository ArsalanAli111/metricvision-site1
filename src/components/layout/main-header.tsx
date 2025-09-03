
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
  const isAuthPage = ['/login', '/signup'].includes(pathname);
  if (isAuthPage) {
    return null;
  }
  
  if (isLoading) {
    return null; // or a loading skeleton
  }
  
  if (user?.role === 'Admin') {
    if (pathname.startsWith('/admin')) {
      return <AdminHeader />;
    }
  }

  if (user?.role === 'Instructor') {
     if (pathname.startsWith('/instructor')) {
      return <InstructorHeader />;
    }
  }
  
  if (user?.role === 'Student') {
    if (pathname.startsWith('/student')) {
      return <Header />;
    }
  }

  // Fallback to LandingHeader for all other public pages
  const publicPaths = [
    '/',
    '/contact',
    '/about',
    '/instructors', // This will now match /instructors/[instructorId]
    '/legal' // This will match all legal pages
  ];

  if (publicPaths.some(path => pathname.startsWith(path))) {
    return <LandingHeader />;
  }

  return null;
}
