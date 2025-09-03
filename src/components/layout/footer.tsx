'use client';

import Link from 'next/link';
import { Logo } from '@/components/icons';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Twitter, Facebook, Instagram, Linkedin } from 'lucide-react';
import { useAuth } from '@/context/auth-context';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';

export function Footer() {
  const { user } = useAuth();
  const pathname = usePathname();
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  if (!isClient) {
    // Render nothing on the server to avoid mismatch on initial load
    return null;
  }
  
  // Define pages where the footer should NOT appear
  const hideFooterPaths = [
    '/login',
    '/signup',
    '/access-denied',
    '/admin',
    // Allow footer on /instructors/[id], but hide on /instructor/dashboard etc.
    '/instructor/dashboard', 
    '/instructor/courses',
    '/instructor/schedule',
    '/instructor/messages',
    '/instructor/profile',
    '/instructor/settings',
    '/student'
  ];

  // Check if the current path starts with any of the paths to hide
  const shouldHideFooter = hideFooterPaths.some(path => pathname.startsWith(path));

  if (shouldHideFooter) {
    return null;
  }

  return (
    <div className="w-full bg-muted/40 px-4 pb-4 sm:px-6 md:px-8">
        <footer className="mx-auto w-full max-w-screen-xl rounded-2xl border bg-card p-8 text-card-foreground shadow-sm">
            <div className="grid grid-cols-2 gap-8 md:grid-cols-4 lg:grid-cols-5">
            {/* Column 1: About */}
            <div className="col-span-2 space-y-4 lg:col-span-1">
                <Link href="/" className="flex items-center gap-2 font-semibold">
                <Logo className="h-8 w-8 text-primary" />
                <span className="text-lg font-bold">
                    LangLearn
                </span>
                </Link>
                <p className="text-sm text-muted-foreground">
                Your gateway to mastering new languages through interactive lessons and a global community.
                </p>
                <div className="flex space-x-4">
                    <Link href="#" className="text-muted-foreground hover:text-primary"><Twitter className="h-5 w-5" /></Link>
                    <Link href="#" className="text-muted-foreground hover:text-primary"><Facebook className="h-5 w-5" /></Link>
                    <Link href="#" className="text-muted-foreground hover:text-primary"><Instagram className="h-5 w-5" /></Link>
                    <Link href="#" className="text-muted-foreground hover:text-primary"><Linkedin className="h-5 w-5" /></Link>
                </div>
            </div>

            {/* Column 2: Quick Links */}
            <div className="space-y-4">
                <h3 className="text-sm font-semibold">Quick Links</h3>
                <ul className="space-y-2">
                    <li><Link href="/" className="text-sm text-muted-foreground hover:text-primary hover:underline">Home</Link></li>
                    <li><Link href="/#courses" className="text-sm text-muted-foreground hover:text-primary hover:underline">Courses</Link></li>
                    <li><Link href="/#instructors" className="text-sm text-muted-foreground hover:text-primary hover:underline">Instructors</Link></li>
                    <li><Link href="/about" className="text-sm text-muted-foreground hover:text-primary hover:underline">About Us</Link></li>
                    <li><Link href="/contact" className="text-sm text-muted-foreground hover:text-primary hover:underline">Contact</Link></li>
                </ul>
            </div>
            
            {/* Column 3: Resources */}
            <div className="space-y-4">
                <h3 className="text-sm font-semibold">Resources</h3>
                <ul className="space-y-2">
                    <li><Link href="/resources/learn" className="text-sm text-muted-foreground hover:text-primary hover:underline">Learn</Link></li>
                    <li><Link href="/resources/forum" className="text-sm text-muted-foreground hover:text-primary hover:underline">Forum</Link></li>
                    <li><Link href="/resources/blog" className="text-sm text-muted-foreground hover:text-primary hover:underline">Blog</Link></li>
                    <li><Link href="/resources/downloads" className="text-sm text-muted-foreground hover:text-primary hover:underline">Downloads</Link></li>
                    <li><Link href="/resources/support" className="text-sm text-muted-foreground hover:text-primary hover:underline">Support</Link></li>
                    <li><Link href="/resources/compare" className="text-sm text-muted-foreground hover:text-primary hover:underline">Compare</Link></li>
                </ul>
            </div>

            {/* Column 4: Newsletter */}
            <div className="col-span-2 space-y-4 lg:col-span-2">
                <h3 className="text-sm font-semibold">Subscribe to our Newsletter</h3>
                <p className="text-sm text-muted-foreground">
                Get weekly tips, product updates, and special offers delivered right to your inbox.
                </p>
                <div className="flex w-full max-w-sm items-center space-x-2">
                <Input type="email" placeholder="Email" />
                <Button type="submit">Subscribe</Button>
                </div>
            </div>
            </div>
            <div className="mt-8 border-t pt-6 text-center text-sm text-muted-foreground">
            <p>&copy; {new Date().getFullYear()} LangLearn. All rights reserved.</p>
            </div>
        </footer>
    </div>
  );
}
