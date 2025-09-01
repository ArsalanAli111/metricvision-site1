import Link from 'next/link';
import { Logo } from '@/components/icons';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Twitter, Facebook, Instagram, Linkedin } from 'lucide-react';

const menuItems = [
    { name: 'Dashboard', href: '/' },
    { name: 'Courses', href: '/courses' },
    { name: 'Schedule', href: '/schedule' },
    { name: 'Message', href: '/message' },
    { name: 'Support', href: '/support' },
];

export function Footer() {
  return (
    <div className="w-full px-4 pb-4 sm:px-6 md:px-8">
        <footer className="mx-auto w-full max-w-screen-xl rounded-2xl border bg-card p-6 text-card-foreground shadow-sm">
            <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {/* Column 1: About */}
            <div className="space-y-4">
                <Link href="/" className="flex items-center gap-2 font-semibold">
                <Logo className="h-8 w-8 text-primary" />
                <span className="text-lg font-bold">
                    LangLearn
                </span>
                </Link>
                <p className="text-sm text-muted-foreground">
                Empowering language learners around the world through innovative technology and community.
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
                <h3 className="text-lg font-semibold">Quick Links</h3>
                <ul className="space-y-2">
                {menuItems.map((item) => (
                    <li key={item.name}>
                    <Link href={item.href} className="text-sm text-muted-foreground hover:text-primary hover:underline">
                        {item.name}
                    </Link>
                    </li>
                ))}
                 <li>
                    <Link href="/knowledge-base" className="text-sm text-muted-foreground hover:text-primary hover:underline">
                        Knowledge Base
                    </Link>
                    </li>
                </ul>
            </div>

            {/* Column 3: Newsletter */}
            <div className="space-y-4">
                <h3 className="text-lg font-semibold">Subscribe to our Newsletter</h3>
                <p className="text-sm text-muted-foreground">
                Get weekly tips, course updates, and special offers delivered right to your inbox.
                </p>
                <div className="flex w-full max-w-sm items-center space-x-2">
                <Input type="email" placeholder="Email" />
                <Button type="submit">Subscribe</Button>
                </div>
            </div>
            </div>
            <div className="mt-8 border-t pt-4 text-center text-sm text-muted-foreground">
            <p>&copy; {new Date().getFullYear()} LangLearn. All rights reserved.</p>
            </div>
        </footer>
    </div>
  );
}
