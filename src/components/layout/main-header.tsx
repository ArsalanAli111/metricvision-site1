
'use client';

import { useAuth } from '@/context/auth-context';
import { usePathname } from 'next/navigation';
import { AdminHeader } from './admin-header';
import { InstructorHeader } from './instructor-header';
import { Header } from './header';

export function MainHeader() {
  const { user } = useAuth();
  const pathname = usePathname();

  // Don't render any header on auth pages
  const isAuthPage = ['/login', '/signup', '/access-denied'].includes(pathname);
  if (isAuthPage || !user) {
    return null;
  }
  
  if (user.role === 'Admin') {
    return <AdminHeader />;
  }

  if (user.role === 'Instructor') {
    return <InstructorHeader />;
  }
  
  if (user.role === 'Student') {
    return <Header />;
  }

  return null;
}
