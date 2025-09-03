
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { CheckCircle } from 'lucide-react';
import Image from 'next/image';
import PageLayout from '@/components/layout/page-layout';


function VocationalSchoolsPageContent() {
  return (
    <div className="bg-muted/40">
      <div className="container mx-auto max-w-screen-lg px-4 py-12 md:py-20">
        <Card className="rounded-2xl shadow-lg">
          <CardHeader className="p-8 text-center">
            <h1 className="text-4xl font-bold tracking-tight md:text-5xl">Vocational Schools</h1>
            <p className="mt-4 text-lg text-muted-foreground">
              Management solutions for career and technical education.
            </p>
          </CardHeader>
           <Image src="https://picsum.photos/seed/vocational/1200/400" alt="Person working with tools" width={1200} height={400} className="w-full h-64 object-cover" data-ai-hint="mechanic workshop" />
          <CardContent className="p-8">
            <div className="prose max-w-none dark:prose-invert">
              <h2 className="text-2xl font-semibold">Introduction</h2>
              <p>
                MetricVision LMS offers a specialized platform for vocational and trade schools that simplifies program management, student tracking, and certification. Our tools are designed to handle the unique demands of hands-on, skills-based education.
              </p>
              
              <h2 className="text-2xl font-semibold mt-8">Key Features</h2>
              <ul className="not-prose space-y-3">
                  <li className="flex items-start gap-3"><CheckCircle className="h-5 w-5 text-primary mt-1 flex-shrink-0" /><span><strong>Program & Certification Tracking:</strong> Manage various certification paths, track student progress toward completion, and issue digital credentials.</span></li>
                  <li className="flex items-start gap-3"><CheckCircle className="h-5 w-5 text-primary mt-1 flex-shrink-0" /><span><strong>Externship & Placement Management:</strong> Coordinate and track student externships, manage employer partnerships, and monitor job placement rates.</span></li>
                  <li className="flex items-start gap-3"><CheckCircle className="h-5 w-5 text-primary mt-1 flex-shrink-0" /><span><strong>Attendance & Competency Tracking:</strong> Log attendance for clock-hour programs and track mastery of specific skills and competencies.</span></li>
                  <li className="flex items-start gap-3"><CheckCircle className="h-5 w-5 text-primary mt-1 flex-shrink-0" /><span><strong>Compliance & Reporting:</strong> Generate reports required for accreditation and compliance with regulatory bodies.</span></li>
              </ul>

              <h2 className="text-xl font-semibold mt-8">Call to Action</h2>
              <p>
                Prepare your students for the workforce more effectively. Contact MetricVision LMS to see how our platform can support your vocational training programs.
              </p>
              <div className="mt-6 text-center">
                <Button asChild size="lg">
                  <Link href="/contact">Request Information</Link>
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}


export default function VocationalSchoolsPage() {
    return (
        <PageLayout>
            <VocationalSchoolsPageContent />
        </PageLayout>
    )
}
