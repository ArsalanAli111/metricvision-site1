'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { CheckCircle2, XCircle, Star } from 'lucide-react';
import Link from 'next/link';

export default function ComparePage() {
    const comparisonData = [
        { feature: 'Core Modules (Student, Faculty, Courses)', us: true, them: true },
        { feature: 'Open-Source & Fully Customizable', us: true, them: true },
        { feature: 'Interactive Learning Dashboard', us: true, them: false },
        { feature: 'Built-in AI Learning Assistant', us: true, them: false },
        { feature: 'Modern, Responsive User Interface', us: true, them: false },
        { feature: 'Community Support Forum', us: true, them: true },
        { feature: 'Dedicated Enterprise Support', us: true, them: true },
        { feature: 'Simple, Predictable Pricing', us: true, them: false },
    ];

  return (
    <div className="bg-muted/40">
      <div className="container mx-auto max-w-screen-lg px-4 py-12 md:py-20">
        <div className="text-center">
            <h1 className="text-4xl font-bold tracking-tight md:text-5xl">
                LangLearn vs. OpenEduCat
            </h1>
            <p className="mt-4 text-lg text-muted-foreground">
                Explore the detailed comparison to discover why LangLearn is the preferred choice.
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
                                <TableHead className="text-center">LangLearn</TableHead>
                                <TableHead className="text-center">OpenEduCat</TableHead>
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
            <p className="mt-4 text-muted-foreground">Join thousands of institutions transforming education with LangLearn.</p>
            <Button size="lg" className="mt-6" asChild>
                <Link href="/signup">Sign Up for Free</Link>
            </Button>
        </div>
      </div>
    </div>
  );
}
