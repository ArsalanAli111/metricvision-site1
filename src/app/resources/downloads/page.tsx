
'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { DownloadCloud, LayoutTemplate } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import PageLayout from '@/components/layout/page-layout';


function DownloadsPageContent() {
  return (
    <div className="bg-muted/40">
      <div className="container mx-auto max-w-screen-lg px-4 py-12 md:py-20">
        <div className="text-center">
            <h1 className="text-4xl font-bold tracking-tight md:text-5xl">
                Downloads & Resources
            </h1>
            <p className="mt-4 text-lg text-muted-foreground">
                Get templates, reports, and other resources to accelerate your data journey.
            </p>
        </div>

        <Card className="mt-12 shadow-xl">
            <div className="grid md:grid-cols-2 items-center">
                <div className="p-8 md:p-12">
                     <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 mb-6">
                        <LayoutTemplate className="h-8 w-8 text-primary" />
                    </div>
                    <h2 className="text-3xl font-bold">Admin Dashboard Template Pack</h2>
                    <p className="text-muted-foreground mt-2">For Academic Year 2024-2025</p>
                    <p className="mt-4">
                        Get a head start with our pre-built dashboard templates for Enrollment, Student Success, and Financial Aid. Compatible with all major data sources. Customize them to fit your exact needs.
                    </p>
                    <div className="mt-8 flex flex-wrap gap-4">
                        <Button size="lg"><DownloadCloud className="mr-2 h-5 w-5" /> Download Templates</Button>
                        <Button size="lg" variant="secondary" asChild><Link href="/contact">Contact Sales</Link></Button>
                    </div>
                </div>
                 <div className="hidden md:block">
                     <Image 
                        src="https://picsum.photos/seed/dashboard-templates/600/600"
                        alt="Dashboard Templates"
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


export default function DownloadsPage() {
    return (
        <PageLayout>
            <DownloadsPageContent />
        </PageLayout>
    )
}
