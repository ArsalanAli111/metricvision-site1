
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { CheckCircle } from 'lucide-react';
import Image from 'next/image';
import PageLayout from '@/components/layout/page-layout';


function K12SchoolsPageContent() {
  return (
    <div className="bg-muted/40">
      <div className="container mx-auto max-w-screen-lg px-4 py-12 md:py-20">
        <Card className="rounded-2xl shadow-lg">
          <CardHeader className="p-8 text-center">
            <h1 className="text-4xl font-bold tracking-tight md:text-5xl">K-12 Schools</h1>
            <p className="mt-4 text-lg text-muted-foreground">
              A unified platform for primary and secondary education.
            </p>
          </CardHeader>
          <Image src="https://picsum.photos/seed/k12/1200/400" alt="Students in a classroom" width={1200} height={400} className="w-full h-64 object-cover" data-ai-hint="classroom students" />
          <CardContent className="p-8">
            <div className="prose max-w-none dark:prose-invert">
              <h2 className="text-2xl font-semibold">Introduction</h2>
              <p>
                MetricVision LMS delivers a comprehensive, integrated solution for K-12 schools and districts. Our platform centralizes student information, classroom management, and parent communication, creating a cohesive digital ecosystem that supports the entire educational community.
              </p>
              
              <h2 className="text-2xl font-semibold mt-8">Key Features</h2>
              <ul className="not-prose space-y-3">
                <li className="flex items-start gap-3"><CheckCircle className="h-5 w-5 text-primary mt-1 flex-shrink-0" /><span><strong>Robust Student Information System (SIS):</strong> A single source of truth for student data, from demographics and enrollment to grades and schedules.</span></li>
                <li className="flex items-start gap-3"><CheckCircle className="h-5 w-5 text-primary mt-1 flex-shrink-0" /><span><strong>Integrated Gradebook and Parent Portal:</strong> Keep parents and students informed with real-time access to grades, attendance, and assignments.</span></li>
                <li className="flex items-start gap-3"><CheckCircle className="h-5 w-5 text-primary mt-1 flex-shrink-0" /><span><strong>State & Federal Reporting:</strong> Simplify compliance with automated report generation for state and federal requirements.</span></li>
                <li className="flex items-start gap-3"><CheckCircle className="h-5 w-5 text-primary mt-1 flex-shrink-0" /><span><strong>Flexible Scheduling Engine:</strong> Build and manage complex master schedules for elementary, middle, and high schools.</span></li>
              </ul>
              
              <h2 className="text-xl font-semibold mt-8">Call to Action</h2>
              <p>
                Bring your school or district together with a unified platform. Contact us to learn how MetricVision LMS can enhance efficiency and student engagement.
              </p>
              <div className="mt-6 text-center">
                <Button asChild size="lg">
                  <Link href="/contact">Request a Demo</Link>
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}


export default function K12SchoolsPage() {
    return (
        <PageLayout>
            <K12SchoolsPageContent />
        </PageLayout>
    )
}
