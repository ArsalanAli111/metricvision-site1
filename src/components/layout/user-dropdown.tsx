
'use client';

import Link from 'next/link';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import {
  User,
  Settings,
  LifeBuoy,
  LogOut,
  UserSquare,
  Shield,
  LayoutDashboard
} from 'lucide-react';
import { ThemeToggle } from '@/components/layout/theme-toggle';
import { DropdownMenuGroup } from '../ui/dropdown-menu';
import { useAuth } from '@/context/auth-context';

export function UserDropdown() {
  const { user, logout } = useAuth();
  const userRole = user?.role;

  const studentMenuItems = [
    { href: '/student/profile', icon: User, label: 'Profile' },
    { href: '/student/settings', icon: Settings, label: 'Settings' },
    { href: '/support', icon: LifeBuoy, label: 'Support' },
  ];
  
  const instructorMenuItems = [
    { href: '/instructor/profile', icon: User, label: 'Profile' }, // Assuming this page will be created
    { href: '/instructor/settings', icon: Settings, label: 'Settings' }, // Assuming this page will be created
    { href: '/support', icon: LifeBuoy, label: 'Support' },
  ];

  const adminMenuItems = [
    { href: '/admin/settings', icon: Settings, label: 'Settings' },
    { href: '/support', icon: LifeBuoy, label: 'Support' },
  ];

  let menuItems;
  switch (userRole) {
      case 'Student':
          menuItems = studentMenuItems;
          break;
      case 'Instructor':
          menuItems = instructorMenuItems;
          break;
      case 'Admin':
          menuItems = adminMenuItems;
          break;
      default:
          menuItems = [];
  }
  
  const dashboardLinks = {
    Student: { href: '/student/dashboard', icon: LayoutDashboard, label: 'My Dashboard' },
    Instructor: { href: '/instructor/dashboard', icon: UserSquare, label: 'Instructor Dashboard' },
    Admin: { href: '/admin/dashboard', icon: Shield, label: 'Admin Panel' },
  };

  const currentDashboard = userRole ? dashboardLinks[userRole] : null;

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Avatar className="h-9 w-9 cursor-pointer">
          <AvatarImage
            src="https://i.pravatar.cc/150?u=a042581f4e29026704d"
            alt={user?.email || "User"}
          />
          <AvatarFallback>{user ? user.email.charAt(0).toUpperCase() : 'U'}</AvatarFallback>
        </Avatar>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-64">
        <DropdownMenuLabel>
            <div className="flex flex-col space-y-1">
                <p className="text-sm font-medium leading-none">{userRole || 'Guest'}</p>
                <p className="text-xs leading-none text-muted-foreground">
                {user?.email || 'Not logged in'}
                </p>
            </div>
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuGroup>
            {currentDashboard && (
                 <DropdownMenuItem asChild>
                    <Link href={currentDashboard.href}>
                        <currentDashboard.icon className="mr-2 h-4 w-4" />
                        <span>{currentDashboard.label}</span>
                    </Link>
                 </DropdownMenuItem>
            )}
            {menuItems.map(item => (
                <DropdownMenuItem key={item.href} asChild>
                    <Link href={item.href}>
                        <item.icon className="mr-2 h-4 w-4" />
                        <span>{item.label}</span>
                    </Link>
                </DropdownMenuItem>
            ))}
        </DropdownMenuGroup>
        
        <DropdownMenuSeparator />
        <DropdownMenuItem onSelect={(e) => e.preventDefault()} className="flex items-center justify-between p-0">
          <span className='p-2'>Theme</span>
          <ThemeToggle />
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem onSelect={logout}>
          <LogOut className="mr-2 h-4 w-4" />
          <span>Log out</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
