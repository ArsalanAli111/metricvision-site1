
'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import {
  Menu,
  BookOpen,
  LayoutDashboard,
  Calendar,
  MessageSquare,
  LifeBuoy,
  Bell,
} from 'lucide-react';
import { Logo } from '@/components/icons';
import { SearchDialog } from './search-dialog';
import { NotificationsDropdown } from './notifications-dropdown';
import { UserDropdown } from './user-dropdown';
import { useAuth } from '@/context/auth-context';
import { usePathname } from 'next/navigation';

const studentMenuItems = [
  { name: 'Dashboard', href: '/', icon: LayoutDashboard },
  { name: 'Courses', href: '/courses', icon: BookOpen },
  { name: 'Schedule', href: '/schedule', icon: Calendar },
  { name: 'Messages', href: '/message', icon: MessageSquare },
  { name: 'Notifications', href: '/notifications', icon: Bell },
  { name: 'Support', href: '/support', icon: LifeBuoy },
];


export function Header() {
  const { user } = useAuth();
  const pathname = usePathname();

  // Do not render this header on non-student pages or auth pages
  const isStudentPage = !pathname.startsWith('/admin') && !pathname.startsWith('/instructor');
  const isAuthPage = pathname === '/login' || pathname === '/signup' || pathname === '/access-denied';

  if (!user || user.role !== 'Student' || !isStudentPage || isAuthPage) {
    return null;
  }

  return (
    <div className="w-full px-4 pt-4 sm:px-6 md:px-8">
      <header className="sticky top-4 z-30 mx-auto flex h-16 w-full max-w-screen-xl items-center gap-4 rounded-2xl border bg-card px-4 shadow-sm md:px-6">
        <Link href="/" className="mr-4 flex items-center gap-2 font-semibold">
          <Logo className="h-8 w-8 text-primary" />
          <span className="hidden text-lg font-bold md:inline-block">
            MetricVision
          </span>
        </Link>
        <nav className="hidden flex-col gap-6 text-lg font-medium md:flex md:flex-row md:items-center md:gap-5 md:text-sm lg:gap-6">
          {studentMenuItems.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className="text-muted-foreground transition-colors hover:text-foreground"
            >
              {item.name}
            </Link>
          ))}
        </nav>
        <div className="flex w-full items-center justify-end gap-2 md:ml-auto md:gap-2 lg:gap-4">
          <SearchDialog />
          <NotificationsDropdown />
          <UserDropdown />
        </div>
        <Sheet>
          <SheetTrigger asChild>
            <Button
              variant="outline"
              size="icon"
              className="ml-2 shrink-0 md:hidden"
            >
              <Menu className="h-5 w-5" />
              <span className="sr-only">Toggle navigation menu</span>
            </Button>
          </SheetTrigger>
          <SheetContent side="left">
            <nav className="grid gap-6 text-lg font-medium">
              <Link
                href="/"
                className="flex items-center gap-2 text-lg font-semibold"
              >
                <Logo className="h-6 w-6" />
                <span className="sr-only">MetricVision</span>
              </Link>
              {studentMenuItems.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className="flex items-center gap-4 text-muted-foreground hover:text-foreground"
                >
                  <item.icon className="h-5 w-5" />
                  {item.name}
                </Link>
              ))}
            </nav>
          </SheetContent>
        </Sheet>
      </header>
    </div>
  );
}
