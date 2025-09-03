
'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { CheckCircle2, XCircle } from 'lucide-react';
import Link from 'next/link';
import PageLayout from '@/components/layout/page-layout';


function ComparePageContent() {
    const comparisonData = [
        { feature: 'Real-Time Student Analytics', us: true, them: true },
        { feature: 'AI-Powered At-Risk Student Identification', us: true, them: false },
        { feature: 'Interactive Course & Enrollment Dashboards', us: true, them: true },
        { feature: 'Custom Report Generation', us: true, them: false },
        { feature: 'Automated Anomaly Detection', us: true, them: false },
        { feature: 'Simple, Predictable Pricing for Education', us: true, them: false },
        { feature: 'Integration with 50+ SIS & LMS Platforms', us: true, them: true },
        { feature: 'Dedicated Higher-Ed Support', us: true, them: true },
    ];

  return (
    <div className="bg-muted/40">
      <div className="container mx-auto max-w-screen-lg px-4 py-12 md:py-20">
        <div className="text-center">
            <h1 className="text-4xl font-bold tracking-tight md:text-5xl">
                MetricVision LMS vs. The Competition
            </h1>
            <p className="mt-4 text-lg text-muted-foreground">
                Explore the detailed comparison to discover why MetricVision LMS is the preferred choice for modern education.
            </p>
        </div>

        <Card className="mt-12 shadow-xl">
            <CardHeader>
                <CardTitle className="text-center text-2xl">Feature Comparison</CardTitle>
            </CardHeader>
            <CardContent>
                <div className="overflow-x-auto">
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead className="w-[50%]">Feature</TableHead>
                                <TableHead className="text-center">MetricVision LMS</TableHead>
                                <TableHead className="text-center">Other Platforms</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {comparisonData.map((item) => (
                                <TableRow key={item.feature}>
                                    <TableCell className="font-medium">{item.feature}</TableCell>
                                    <TableCell className="text-center">
                                        {item.us ? <CheckCircle2 className="h-6 w-6 text-green-500 mx-auto" /> : <XCircle className="h-6 w-6 text-destructive mx-auto" />}
                                    </TableCell>
                                    <TableCell className="text-center">
                                        {item.them ? <CheckCircle2 className="h-6 w-6 text-green-500 mx-auto" /> : <XCircle className="h-6 w-6 text-destructive mx-auto" />}
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </div>
            </CardContent>
        </Card>

        <div className="mt-16 text-center">
            <h2 className="text-3xl font-bold">Ready to Get Started?</h2>
            <p className="mt-4 text-muted-foreground">Join thousands of institutions transforming their data into decisions.</p>
            <Button size="lg" className="mt-6" asChild>
                <Link href="/signup">Sign Up for Free</Link>
            </Button>
        </div>
      </div>
    </div>
  );
}


export default function ComparePage() {
    return (
        <PageLayout>
            <ComparePageContent />
        </PageLayout>
    )
}
