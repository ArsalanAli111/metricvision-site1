
'use client';

import Link from 'next/link';
import { Logo } from '@/components/icons';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Twitter, Facebook, Instagram, Linkedin } from 'lucide-react';
import { useAuth } from '@/context/auth-context';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';

const footerMenu = {
  services: [
    { name: 'Implementation', href: '#' },
    { name: 'Consulting', href: '#' },
    { name: 'Integration', href: '#' },
    { name: 'Training', href: '#' },
  ],
  partners: [
    { name: 'Elite', href: '#' },
    { name: 'Premium', href: '#' },
    { name: 'Associate', href: '#' },
    { name: 'Become a Partner', href: '#' },
    { name: 'Partners Directory', href: '#' },
    { name: 'OpenEduCat OEM', href: '#' },
  ],
  community: [
    { name: 'Documentation', href: '#' },
    { name: 'Compare Edition', href: '/resources/compare' },
    { name: 'Forum', href: '/resources/forum' },
    { name: 'Blog', href: '/resources/blog' },
    { name: 'FAQ', href: '#' },
    { name: 'Release Notes', href: '#' },
    { name: 'Open Source Licensing Demystified', href: '#' },
  ],
  resources: [
    { name: 'Clients', href: '#' },
    { name: 'Code', href: '#' },
    { name: 'Mobile App', href: '#' },
    { name: 'Brand Assets', href: '#' },
    { name: 'Videos', href: '#' },
    { name: 'Downloads', href: '/resources/downloads' },
  ],
  aboutUs: [
    { name: 'About Us', href: '/about' },
    { name: 'What We Do', href: '#' },
    { name: 'Legal', href: '/legal/terms-of-service' },
    { name: 'In The News', href: '#' },
    { name: 'Events', href: '#' },
    { name: 'Career', href: '#' },
    { name: 'Corporate', href: '#' },
    { name: 'General Terms Of Sale', href: '#' },
    { name: 'Return & Refund', href: '/legal/refund-policy' },
    { name: 'Privacy Policy', href: '/legal/privacy-policy' },
    { name: 'Disclaimer', href: '#' },
  ],
};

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
    '/instructor/dashboard', 
    '/instructor/courses',
    '/instructor/schedule',
    '/instructor/messages',
    '/instructor/profile',
    '/instructor/settings',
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
                        <span className="text-lg font-bold">LangLearn</span>
                    </Link>
                    <p className="text-sm text-muted-foreground">
                        Your gateway to mastering new languages through interactive lessons and a global community.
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
                <p>&copy; {new Date().getFullYear()} LangLearn. All rights reserved.</p>
            </div>
        </footer>
    </div>
  );
}
