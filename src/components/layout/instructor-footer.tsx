
'use client';

import Link from 'next/link';

export function InstructorFooter() {
  return (
    <footer className="w-full border-t bg-muted/40 p-4">
        <div className="mx-auto flex max-w-screen-xl flex-col items-center justify-between gap-2 text-center text-sm text-muted-foreground md:flex-row">
            <p>&copy; {new Date().getFullYear()} MetricVision LMS for Instructors. All rights reserved.</p>
            <div className="flex gap-4">
                <Link href="/legal/terms-of-service" className="hover:text-primary hover:underline">Terms</Link>
                <Link href="/legal/privacy-policy" className="hover:text-primary hover:underline">Privacy</Link>
                <Link href="/contact" className="hover:text-primary hover:underline">Contact Support</Link>
            </div>
        </div>
    </footer>
  );
}
