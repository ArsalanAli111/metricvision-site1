
'use client';

import Link from 'next/link';

export function AdminFooter() {
  return (
    <footer className="w-full border-t bg-muted/40 p-4 text-center text-sm text-muted-foreground">
      <p>&copy; {new Date().getFullYear()} MetricVision LMS Admin Panel. All rights reserved. Version 1.0.0</p>
    </footer>
  );
}
