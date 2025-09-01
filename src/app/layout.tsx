import type {Metadata} from 'next';
import './globals.css';
import { Toaster } from "@/components/ui/toaster"
import { Be_Vietnam_Pro } from 'next/font/google';
import { Footer } from '@/components/layout/footer';

const beVietnamPro = Be_Vietnam_Pro({
  weight: ['400', '500', '600', '700'],
  subsets: ['latin'],
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Language Learning Dashboard',
  description: 'A modern dashboard to track your language learning progress.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${beVietnamPro.className} antialiased flex flex-col min-h-screen`}>
        <div className="flex-grow">
            {children}
        </div>
        <Footer />
        <Toaster />
      </body>
    </html>
  );
}
