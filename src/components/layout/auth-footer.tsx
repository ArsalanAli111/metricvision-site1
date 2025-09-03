
'use client';

import Link from 'next/link';

export function AuthFooter() {
  return (
    <footer className="absolute bottom-0 w-full p-4 text-center text-sm text-muted-foreground">
      <p>&copy; {new Date().getFullYear()} MetricVision LMS. <Link href="/legal/privacy-policy" className="underline">Privacy Policy</Link> & <Link href="/legal/terms-of-service" className="underline">Terms</Link>.</p>
    </footer>
  );
}
