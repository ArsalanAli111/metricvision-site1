
'use client';

import Link from 'next/link';
import { Logo } from '@/components/icons';
import { footerMenu } from '@/lib/menu-data';

export function Footer() {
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
                </div>
                
                <div className="space-y-4">
                    <h3 className="text-sm font-semibold">Company</h3>
                    <ul className="space-y-2">
                        <li><Link href="/about" className="text-sm text-muted-foreground hover:text-primary hover:underline">About Us</Link></li>
                        <li><Link href="/about/what-we-do" className="text-sm text-muted-foreground hover:text-primary hover:underline">What We Do</Link></li>
                        <li><Link href="/about/career" className="text-sm text-muted-foreground hover:text-primary hover:underline">Career</Link></li>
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
