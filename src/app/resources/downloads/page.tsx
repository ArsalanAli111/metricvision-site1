'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { DownloadCloud, Github, Box } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

export default function DownloadsPage() {
  return (
    <div className="bg-muted/40">
      <div className="container mx-auto max-w-screen-lg px-4 py-12 md:py-20">
        <div className="text-center">
            <h1 className="text-4xl font-bold tracking-tight md:text-5xl">
                Downloads
            </h1>
            <p className="mt-4 text-lg text-muted-foreground">
                Download the Open-Source ERP System for Your Institute.
            </p>
        </div>

        <Card className="mt-12 shadow-xl">
            <div className="grid md:grid-cols-2 items-center">
                <div className="p-8 md:p-12">
                     <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 mb-6">
                        <DownloadCloud className="h-8 w-8 text-primary" />
                    </div>
                    <h2 className="text-3xl font-bold">OpenEduCat v17.0</h2>
                    <p className="text-muted-foreground mt-2">Latest stable release</p>
                    <p className="mt-4">
                        Get the complete open-source ERP solution designed for educational institutions. Manage students, courses, faculty, and more with a powerful, flexible, and free platform.
                    </p>
                    <div className="mt-8 flex flex-wrap gap-4">
                        <Button size="lg"><Box className="mr-2 h-5 w-5" /> Download .zip</Button>
                        <Button size="lg" variant="secondary"><Github className="mr-2 h-5 w-5" /> View on GitHub</Button>
                    </div>
                </div>
                 <div className="hidden md:block">
                     <Image 
                        src="https://picsum.photos/seed/erp/600/600"
                        alt="ERP System Dashboard"
                        width={600}
                        height={600}
                        className="h-full w-full object-cover rounded-r-lg"
                        data-ai-hint="dashboard software"
                     />
                 </div>
            </div>
        </Card>
      </div>
    </div>
  );
}
