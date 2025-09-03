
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
  
  const companyLinks = [
    { name: 'About Us', href: '/about' },
    { name: 'What We Do', href: '/about/what-we-do' },
    { name: 'In The News', href: '/about/in-the-news' },
    { name: 'Events', href: '/about/events' },
    { name: 'Career', href: '/about/career' },
    { name: 'Corporate', href: '/about/corporate' },
  ];
  
  const policyLinks = [
    { name: 'Terms Of Sale', href: '/legal/terms-of-sale' },
    { name: 'Return & Refund', href: '/legal/refund-policy' },
    { name: 'Privacy Policy', href: '/legal/privacy-policy' },
    { name: 'Disclaimer', href: '/legal/disclaimer' },
    { name: 'Terms of Service', href: '/legal/terms-of-service' },
    { name: 'Cookie Policy', href: '/legal/cookie-policy' },
    { name: 'Open Source Licensing', href: '/community/licensing' },
  ];


  return (
    <div className="w-full bg-muted/40 px-4 pb-4 sm:px-6 md:px-8">
        <footer className="mx-auto w-full max-w-screen-xl rounded-2xl border bg-card p-8 text-card-foreground shadow-sm">
            <div className="grid grid-cols-2 gap-8 md:grid-cols-4 lg:grid-cols-5">
                <div className="col-span-2 space-y-4 lg:col-span-1">
                    <Link href="/" className="flex items-center gap-2 font-semibold">
                        <Logo className="h-8 w-8 text-primary" />
                        <span className="text-lg font-bold">MetricVision LMS</span>
                    </Link>
                    <p className="text-sm text-muted-foreground">
                        The AI-powered Learning Management System for modern education.
                    </p>
                     <div className="flex space-x-4 pt-2">
                        <Link href="#" className="text-muted-foreground hover:text-primary"><Twitter className="h-5 w-5" /></Link>
                        <Link href="#" className="text-muted-foreground hover:text-primary"><Facebook className="h-5 w-5" /></Link>
                        <Link href="#" className="text-muted-foreground hover:text-primary"><Instagram className="h-5 w-5" /></Link>
                        <Link href="#" className="text-muted-foreground hover:text-primary"><Linkedin className="h-5 w-5" /></Link>
                    </div>
                </div>
                
                 <div className="space-y-4">
                    <h3 className="text-sm font-semibold">Company</h3>
                    <ul className="space-y-2">
                        {companyLinks.map(item => (
                            <li key={item.name}><Link href={item.href} className="text-sm text-muted-foreground hover:text-primary hover:underline">{item.name}</Link></li>
                        ))}
                    </ul>
                </div>

                <div className="space-y-4">
                    <h3 className="text-sm font-semibold">Services</h3>
                    <ul className="space-y-2">
                        {footerMenu.services.map(item => (
                            <li key={item.name}><Link href={item.href} className="text-sm text-muted-foreground hover:text-primary hover:underline">{item.name}</Link></li>
                        ))}
                    </ul>
                </div>
                
                <div className="space-y-4">
                    <h3 className="text-sm font-semibold">Partners</h3>
                    <ul className="space-y-2">
                        {footerMenu.partners.map(item => (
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
            </div>
            
            <div className="mt-12 border-t pt-8">
                <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 md:justify-start">
                    {policyLinks.map(item => (
                        <Link key={item.name} href={item.href} className="text-sm text-muted-foreground hover:text-primary hover:underline">{item.name}</Link>
                    ))}
                </div>
                <div className="mt-8 text-center text-sm text-muted-foreground md:text-left">
                    <p>&copy; {new Date().getFullYear()} MetricVision LMS. All rights reserved.</p>
                </div>
            </div>
        </footer>
    </div>
  );
}
