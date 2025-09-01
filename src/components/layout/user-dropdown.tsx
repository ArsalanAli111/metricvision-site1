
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
                <p className="text-sm font-medium leading-none">{userRole || 'User'}</p>
                <p className="text-xs leading-none text-muted-foreground">
                {user?.email || 'user@example.com'}
                </p>
            </div>
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuGroup>
          <DropdownMenuItem asChild>
            <Link href="/profile">
              <User className="mr-2 h-4 w-4" />
              <span>Profile</span>
            </Link>
          </DropdownMenuItem>
          <DropdownMenuItem asChild>
            <Link href="/settings">
              <Settings className="mr-2 h-4 w-4" />
              <span>Settings</span>
            </Link>
          </DropdownMenuItem>
           <DropdownMenuItem asChild>
            <Link href="/support">
                <LifeBuoy className="mr-2 h-4 w-4" />
                <span>Support</span>
            </Link>
          </DropdownMenuItem>
        </DropdownMenuGroup>
        
        {userRole && (
          <>
            <DropdownMenuSeparator />
            <DropdownMenuGroup>
              <DropdownMenuLabel className='text-xs font-normal text-muted-foreground'>My Dashboard</DropdownMenuLabel>
               {userRole === 'Student' && (
                 <DropdownMenuItem asChild>
                    <Link href="/">
                        <LayoutDashboard className="mr-2 h-4 w-4" />
                        <span>Student Dashboard</span>
                    </Link>
                 </DropdownMenuItem>
               )}
               {userRole === 'Instructor' && (
                 <DropdownMenuItem asChild>
                    <Link href="/instructor/dashboard">
                        <UserSquare className="mr-2 h-4 w-4" />
                        <span>Instructor Dashboard</span>
                    </Link>
                 </DropdownMenuItem>
               )}
               {userRole === 'Admin' && (
                 <DropdownMenuItem asChild>
                    <Link href="/admin/dashboard">
                        <Shield className="mr-2 h-4 w-4" />
                        <span>Admin Panel</span>
                    </Link>
                 </DropdownMenuItem>
               )}
            </DropdownMenuGroup>
          </>
        )}

        <DropdownMenuSeparator />
        <DropdownMenuItem onSelect={(e) => e.preventDefault()} className="flex items-center justify-between">
            <span>Theme</span>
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
