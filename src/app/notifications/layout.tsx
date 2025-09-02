
'use client';

import * as React from 'react';
import { useAuth } from '@/context/auth-context';
import { Skeleton } from '@/components/ui/skeleton';
import { Header } from '@/components/layout/header';
import { InstructorHeader } from '@/components/layout/instructor-header';
import { AdminHeader } from '@/components/layout/admin-header';
import { Footer } from '@/components/layout/footer';

export default function NotificationsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { user, isLoading } = useAuth();

  const renderHeader = () => {
    if (isLoading) {
      return (
        <div className="w-full px-4 pt-4 sm:px-6 md:px-8">
            <Skeleton className="sticky top-4 z-30 mx-auto flex h-16 w-full max-w-screen-xl items-center gap-4 rounded-2xl" />
        </div>
      )
    }
    switch (user?.role) {
      case 'Admin':
        return <AdminHeader />;
      case 'Instructor':
        return <InstructorHeader />;
      case 'Student':
      default:
        return <Header />;
    }
  };

  return (
    <div className="flex min-h-screen flex-col">
      {renderHeader()}
      <main className="flex-grow">{children}</main>
      <Footer />
    </div>
  );
}
