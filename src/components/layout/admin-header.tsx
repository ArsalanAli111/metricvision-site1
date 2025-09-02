
'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import {
  Menu,
  LayoutDashboard,
  Users,
  BookOpen,
  Calendar,
  MessageSquare,
  BarChart2,
  Settings,
} from 'lucide-react';
import { Logo } from '@/components/icons';
import { UserDropdown } from '@/components/layout/user-dropdown';
import { useAuth } from '@/context/auth-context';
import { usePathname } from 'next/navigation';

const menuItems = [
  { name: 'Dashboard', href: '/admin/dashboard', icon: LayoutDashboard },
  { name: 'Users', href: '/admin/users', icon: Users },
  { name: 'Courses', href: '/admin/courses', icon: BookOpen },
  { name: 'Schedule', href: '/admin/schedule', icon: Calendar },
  { name: 'Messages', href: '/admin/messages', icon: MessageSquare },
  { name: 'Reports', href: '/admin/reports', icon: BarChart2 },
  { name: 'Settings', href: '/admin/settings', icon: Settings },
];


export function AdminHeader() {
  const { user } = useAuth();
  const pathname = usePathname();

  // Do not render this header on non-admin pages
  if (!user || user.role !== 'Admin' || !pathname.startsWith('/admin')) {
    return null;
  }

  return (
    <div className="w-full px-4 pt-4 sm:px-6 md:px-8">
      <header className="sticky top-4 z-30 mx-auto flex h-16 w-full max-w-screen-xl items-center gap-4 rounded-2xl border bg-card px-4 shadow-sm md:px-6">
        <Link href="/admin/dashboard" className="mr-4 flex items-center gap-2 font-semibold">
          <Logo className="h-8 w-8 text-primary" />
          <span className="hidden text-lg font-bold md:inline-block">
            Admin
          </span>
        </Link>
        <nav className="hidden flex-col gap-6 text-lg font-medium md:flex md:flex-row md:items-center md:gap-5 md:text-sm lg:gap-6">
          {menuItems.map((item) => (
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
          <UserDropdown />
           <Sheet>
              <SheetTrigger asChild>
                <Button
                  variant="outline"
                  size="icon"
                  className="shrink-0 md:hidden"
                >
                  <Menu className="h-5 w-5" />
                  <span className="sr-only">Toggle navigation menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="flex flex-col">
                <nav className="grid flex-1 gap-6 text-lg font-medium">
                  <Link
                    href="/admin/dashboard"
                    className="flex items-center gap-2 text-lg font-semibold"
                  >
                    <Logo className="h-6 w-6 text-primary" />
                    <span>Admin Panel</span>
                  </Link>
                  {menuItems.map((item) => (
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
        </div>
      </header>
    </div>
  );
}
