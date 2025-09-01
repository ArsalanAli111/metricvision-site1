import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import {
  Menu,
  LayoutDashboard,
  BookOpen,
  Calendar,
  MessageSquare,
  ChevronLeft,
} from 'lucide-react';
import { Logo } from '@/components/icons';
import { UserDropdown } from '@/components/layout/user-dropdown';
import { NotificationsDropdown } from '@/components/layout/notifications-dropdown';

const menuItems = [
  { name: 'Dashboard', href: '/instructor/dashboard', icon: LayoutDashboard },
  { name: 'Courses', href: '/instructor/courses', icon: BookOpen },
  { name: 'Schedule', href: '/instructor/schedule', icon: Calendar },
  { name: 'Messages', href: '/instructor/messages', icon: MessageSquare },
];

export function InstructorHeader() {
  return (
    <div className="w-full px-4 pt-4 sm:px-6 md:px-8">
      <header className="sticky top-4 z-30 mx-auto flex h-16 w-full max-w-screen-xl items-center gap-4 rounded-2xl border bg-card px-4 shadow-sm md:px-6">
        <Link href="/instructor/dashboard" className="mr-4 flex items-center gap-2 font-semibold">
          <Logo className="h-8 w-8 text-primary" />
          <span className="hidden text-lg font-bold md:inline-block">
            Instructor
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
           <NotificationsDropdown />
          <Button asChild variant="outline" size="sm">
            <Link href="/">
              <ChevronLeft className="mr-2 h-4 w-4" />
              Student View
            </Link>
          </Button>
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
              <SheetContent side="left">
                <nav className="grid gap-6 text-lg font-medium">
                  <Link
                    href="/instructor/dashboard"
                    className="flex items-center gap-2 text-lg font-semibold"
                  >
                    <Logo className="h-6 w-6 text-primary" />
                    <span>Instructor Panel</span>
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
