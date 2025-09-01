'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Sidebar,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarContent,
  SidebarFooter,
} from '@/components/ui/sidebar';
import {
  LayoutDashboard,
  Users,
  BookOpen,
  Calendar,
  MessageSquare,
  BarChart2,
  Settings,
  LogOut,
  ChevronLeft,
} from 'lucide-react';
import { Logo } from '@/components/icons';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

const menuItems = [
  {
    href: '/admin/dashboard',
    label: 'Dashboard',
    icon: LayoutDashboard,
  },
  {
    href: '/admin/users',
    label: 'Users',
    icon: Users,
  },
  {
    href: '/admin/courses',
    label: 'Courses',
    icon: BookOpen,
  },
  {
    href: '/admin/schedule',
    label: 'Schedule',
    icon: Calendar,
  },
  {
    href: '/admin/messages',
    label: 'Messages',
    icon: MessageSquare,
  },
  {
    href: '/admin/reports',
    label: 'Reports',
    icon: BarChart2,
  },
  {
    href: '/admin/settings',
    label: 'Settings',
    icon: Settings,
  },
];

export function AdminSidebar({ isMobile = false }) {
  const pathname = usePathname();

  const sidebarContent = (
    <>
      <SidebarHeader>
        <div className="flex items-center gap-2">
          <Logo className="h-8 w-8 text-primary" />
          <span className="text-lg font-bold">Admin Panel</span>
        </div>
      </SidebarHeader>
      <SidebarContent className="p-2">
        <SidebarMenu>
          {menuItems.map((item) => (
            <SidebarMenuItem key={item.href}>
              <Link href={item.href}>
                <SidebarMenuButton
                  isActive={pathname === item.href}
                  tooltip={isMobile ? undefined : item.label}
                >
                  <item.icon className="h-5 w-5" />
                  <span>{item.label}</span>
                </SidebarMenuButton>
              </Link>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter className="p-2">
        <SidebarMenu>
          <SidebarMenuItem>
             <Link href="/">
                <SidebarMenuButton tooltip={isMobile ? undefined : "Back to App"}>
                    <ChevronLeft className="h-5 w-5" />
                    <span>Back to App</span>
                </SidebarMenuButton>
              </Link>
          </SidebarMenuItem>
          <SidebarMenuItem>
             <div className="flex items-center gap-2 rounded-lg p-2 transition-colors hover:bg-sidebar-accent">
                <Avatar className="h-9 w-9">
                    <AvatarImage src="https://i.pravatar.cc/150?u=admin" />
                    <AvatarFallback>A</AvatarFallback>
                </Avatar>
                <div className="flex-1 overflow-hidden">
                    <p className="truncate text-sm font-semibold">Admin User</p>
                    <p className="truncate text-xs text-sidebar-foreground/70">admin@langlearn.com</p>
                </div>
                 <LogOut className="h-5 w-5 shrink-0" />
            </div>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </>
  );

  if (isMobile) {
    return sidebarContent;
  }

  return (
    <Sidebar>
      {sidebarContent}
    </Sidebar>
  );
}
