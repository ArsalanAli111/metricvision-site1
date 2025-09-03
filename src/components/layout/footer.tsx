
'use client';

import Link from 'next/link';
import { Logo } from '@/components/icons';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Twitter, Facebook, Instagram, Linkedin } from 'lucide-react';
import { useAuth } from '@/context/auth-context';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { footerMenu } from '@/lib/menu-data';

export function Footer() {
  const { user } = useAuth();
  const pathname = usePathname();
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  if (!isClient) {
    return null;
  }
  
  const hideFooterPaths = [
    '/login',
    '/signup',
    '/access-denied',
    '/admin',
    '/instructor',
    '/student'
  ];

  const shouldHideFooter = hideFooterPaths.some(path => pathname.startsWith(path));

  if (shouldHideFooter) {
    return null;
  }

  return (
    <div className="w-full bg-muted/40 px-4 pb-4 sm:px-6 md:px-8">
        <footer className="mx-auto w-full max-w-screen-xl rounded-2xl border bg-card p-8 text-card-foreground shadow-sm">
            <div className="grid grid-cols-2 gap-8 md:grid-cols-4 lg:grid-cols-6">
                <div className="col-span-2 lg:col-span-2 space-y-4">
                    <Link href="/" className="flex items-center gap-2 font-semibold">
                        <Logo className="h-8 w-8 text-primary" />
                        <span className="text-lg font-bold">MetricVision</span>
                    </Link>
                    <p className="text-sm text-muted-foreground">
                        The AI-powered platform for KPI monitoring and data visualization.
                    </p>
                     <div className="flex space-x-4 pt-2">
                        <Link href="#" className="text-muted-foreground hover:text-primary"><Twitter className="h-5 w-5" /></Link>
                        <Link href="#" className="text-muted-foreground hover:text-primary"><Facebook className="h-5 w-5" /></Link>
                        <Link href="#" className="text-muted-foreground hover:text-primary"><Instagram className="h-5 w-5" /></Link>
                        <Link href="#" className="text-muted-foreground hover:text-primary"><Linkedin className="h-5 w-5" /></Link>
                    </div>
                </div>

                <div className="space-y-4">
                    <h3 className="text-sm font-semibold">Services</h3>
                    <ul className="space-y-2">
                        {footerMenu.services.map(item => (
                            <li key={item.name}><Link href={item.href} className="text-sm text-muted-foreground hover:text-primary hover:underline">{item.name}</Link></li>
                        ))}
                    </ul>
                     <h3 className="text-sm font-semibold pt-4">Partners</h3>
                    <ul className="space-y-2">
                        {footerMenu.partners.map(item => (
                            <li key={item.name}><Link href={item.href} className="text-sm text-muted-foreground hover:text-primary hover:underline">{item.name}</Link></li>
                        ))}
                    </ul>
                </div>

                <div className="space-y-4">
                    <h3 className="text-sm font-semibold">Community</h3>
                    <ul className="space-y-2">
                        {footerMenu.community.map(item => (
                            <li key={item.name}><Link href={item.href} className="text-sm text-muted-foreground hover:text-primary hover:underline">{item.name}</Link></li>
                        ))}
                    </ul>
                </div>

                <div className="space-y-4">
                    <h3 className="text-sm font-semibold">Resources</h3>
                    <ul className="space-y-2">
                        {footerMenu.resources.map(item => (
                            <li key={item.name}><Link href={item.href} className="text-sm text-muted-foreground hover:text-primary hover:underline">{item.name}</Link></li>
                        ))}
                    </ul>
                </div>

                <div className="space-y-4">
                    <h3 className="text-sm font-semibold">About Us</h3>
                    <ul className="space-y-2">
                        {footerMenu.aboutUs.map(item => (
                            <li key={item.name}><Link href={item.href} className="text-sm text-muted-foreground hover:text-primary hover:underline">{item.name}</Link></li>
                        ))}
                    </ul>
                </div>
            </div>
            <div className="mt-8 border-t pt-6 text-center text-sm text-muted-foreground">
                <p>&copy; {new Date().getFullYear()} MetricVision. All rights reserved.</p>
            </div>
        </footer>
    </div>
  );
}
