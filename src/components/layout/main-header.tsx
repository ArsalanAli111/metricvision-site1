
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
    return (
        <div className="w-full px-4 pt-4 sm:px-6 md:px-8">
            <header className="sticky top-4 z-30 mx-auto flex h-16 w-full max-w-screen-xl items-center gap-4 rounded-2xl border bg-card px-4 shadow-sm md:px-6">
                {/* Skeleton for header */}
            </header>
        </div>
    );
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

  // Fallback to LandingHeader for all other public pages.
  // Using a more robust check for public paths.
  const publicPathPrefixes = [
    '/',
    '/contact',
    '/about',
    '/instructors',
    '/legal',
    '/resources',
    '/services',
    '/partners',
    '/community',
    '/solutions',
  ];

  // A more specific check to ensure only the root '/' matches.
  if (pathname === '/') {
      return <LandingHeader />;
  }
  
  // Check if the current path starts with any of the public prefixes,
  // but is not one of the user-specific dashboard routes.
  const isPublicPath = publicPathPrefixes.some(prefix => prefix !== '/' && pathname.startsWith(prefix));

  if (isPublicPath) {
    return <LandingHeader />;
  }

  return <LandingHeader />;
}
