'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { ChevronDown, Menu } from 'lucide-react';
import { Logo } from '@/components/icons';
import { ThemeToggle } from './theme-toggle';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSub,
  DropdownMenuSubTrigger,
  DropdownMenuSubContent,
  DropdownMenuPortal,
} from '@/components/ui/dropdown-menu';

const menuItems = [
  { name: 'Home', href: '/' },
  { name: 'Features', href: '/#features' },
  { name: 'Courses', href: '/#courses' },
  { name: 'Instructors', href: '/#instructors' },
];

const solutionMenuItems = {
    institutions: [
        { name: 'University Management', href: '/solutions/university-management' },
        { name: 'Highschool Management', href: '/solutions/highschool-management' },
        { name: 'College Management', href: '/solutions/college-management' },
        { name: 'Boot Camps & Summer Schools', href: '/solutions/boot-camps' },
        { name: 'Preschool Institutions', href: '/solutions/preschool-institutions' },
        { name: 'K-12 Schools', href: '/solutions/k-12-schools' },
        { name: 'Faith-Based Schools', href: '/solutions/faith-based-schools' },
        { name: 'Vocational Schools', href: '/solutions/vocational-schools' },
        { name: 'Music Schools', href: '/solutions/music-schools' },
    ],
    achievements: [
        { name: 'Company Achievements Over Years', href: '/solutions/achievements' },
        { name: 'G2 High Performer', href: '/solutions/g2-high-performer' },
        { name: 'Academic Advising – Momentum Leader', href: '/solutions/academic-advising-momentum' },
        { name: 'Admissions and Enrollment Management – High Performer', href: '/solutions/admissions-enrollment' },
        { name: 'Academic Advising – High Performer', href: '/solutions/academic-advising-high' },
    ]
};

const resourceMenuItems = [
    { name: 'Learn', href: '/resources/learn', description: 'Acquire module knowledge' },
    { name: 'Forum', href: '/resources/forum', description: 'Join the community' },
    { name: 'Blog', href: '/resources/blog', description: 'Read our articles' },
    { name: 'Downloads', href: '/resources/downloads', description: 'Get our ERP system' },
    { name: 'Support', href: '/resources/support', description: 'Find help and resources' },
    { name: 'Compare', href: '/resources/compare', description: 'Why we are the best choice' },
];


export function LandingHeader() {
  return (
    <div className="w-full px-4 pt-4 sm:px-6 md:px-8">
      <header className="sticky top-4 z-30 mx-auto flex h-16 w-full max-w-screen-xl items-center justify-between gap-4 rounded-2xl border bg-card px-4 shadow-sm md:px-6">
        <Link href="/" className="flex items-center gap-2 font-semibold">
          <Logo className="h-8 w-8 text-primary" />
          <span className="text-lg font-bold">
            LangLearn
          </span>
        </Link>
        <nav className="hidden items-center gap-6 text-sm font-medium md:flex">
          {menuItems.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className="text-muted-foreground transition-colors hover:text-foreground"
            >
              {item.name}
            </Link>
          ))}
          <DropdownMenu>
            <DropdownMenuTrigger className="flex items-center gap-1 text-muted-foreground transition-colors hover:text-foreground">
              Solutions <ChevronDown className="h-4 w-4" />
            </DropdownMenuTrigger>
            <DropdownMenuContent>
                <DropdownMenuSub>
                    <DropdownMenuSubTrigger>By Institution Type</DropdownMenuSubTrigger>
                    <DropdownMenuPortal>
                        <DropdownMenuSubContent>
                            {solutionMenuItems.institutions.map(item => (
                                <DropdownMenuItem key={item.name} asChild>
                                    <Link href={item.href}>{item.name}</Link>
                                </DropdownMenuItem>
                            ))}
                        </DropdownMenuSubContent>
                    </DropdownMenuPortal>
                </DropdownMenuSub>
                <DropdownMenuSub>
                    <DropdownMenuSubTrigger>Our Achievements</DropdownMenuSubTrigger>
                     <DropdownMenuPortal>
                        <DropdownMenuSubContent>
                            {solutionMenuItems.achievements.map(item => (
                                <DropdownMenuItem key={item.name} asChild>
                                    <Link href={item.href}>{item.name}</Link>
                                </DropdownMenuItem>
                            ))}
                        </DropdownMenuSubContent>
                    </DropdownMenuPortal>
                </DropdownMenuSub>
            </DropdownMenuContent>
          </DropdownMenu>
            <DropdownMenu>
                <DropdownMenuTrigger className="flex items-center gap-1 text-muted-foreground transition-colors hover:text-foreground">
                    Resources <ChevronDown className="h-4 w-4" />
                </DropdownMenuTrigger>
                <DropdownMenuContent>
                    {resourceMenuItems.map(item => (
                        <DropdownMenuItem key={item.name} asChild>
                            <Link href={item.href}>{item.name}</Link>
                        </DropdownMenuItem>
                    ))}
                </DropdownMenuContent>
            </DropdownMenu>
            <Link href="/about" className="text-muted-foreground transition-colors hover:text-foreground">About</Link>
            <Link href="/contact" className="text-muted-foreground transition-colors hover:text-foreground">Contact</Link>
        </nav>
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <Button asChild variant="outline">
            <Link href="/login">Login</Link>
          </Button>
          <Button asChild>
            <Link href="/signup">Sign Up</Link>
          </Button>
           <div className="md:hidden">
            <Sheet>
                <SheetTrigger asChild>
                    <Button
                    variant="outline"
                    size="icon"
                    >
                    <Menu className="h-5 w-5" />
                    <span className="sr-only">Toggle navigation menu</span>
                    </Button>
                </SheetTrigger>
                <SheetContent side="left">
                    <nav className="grid gap-6 text-lg font-medium">
                        <Link
                            href="#"
                            className="flex items-center gap-2 text-lg font-semibold mb-4"
                        >
                            <Logo className="h-6 w-6 text-primary" />
                            <span>LangLearn</span>
                        </Link>
                        {[...menuItems].map((item) => (
                            <Link
                                key={item.name}
                                href={item.href}
                                className="text-muted-foreground hover:text-foreground"
                            >
                            {item.name}
                            </Link>
                        ))}
                         <h4 className="font-semibold text-muted-foreground">Solutions</h4>
                         {solutionMenuItems.institutions.map(item => <Link key={item.name} href={item.href} className="text-muted-foreground hover:text-foreground text-base pl-4">{item.name}</Link>)}
                         {solutionMenuItems.achievements.map(item => <Link key={item.name} href={item.href} className="text-muted-foreground hover:text-foreground text-base pl-4">{item.name}</Link>)}

                         <h4 className="font-semibold text-muted-foreground">Resources</h4>
                         {resourceMenuItems.map(item => <Link key={item.name} href={item.href} className="text-muted-foreground hover:text-foreground text-base pl-4">{item.name}</Link>)}
                         <Link href="/about" className="text-muted-foreground hover:text-foreground">About</Link>
                         <Link href="/contact" className="text-muted-foreground hover:text-foreground">Contact</Link>
                    </nav>
                </SheetContent>
            </Sheet>
           </div>
        </div>
      </header>
    </div>
  );
}
