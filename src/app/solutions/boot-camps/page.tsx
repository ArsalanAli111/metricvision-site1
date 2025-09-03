
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { CheckCircle } from 'lucide-react';
import Image from 'next/image';
import PageLayout from '@/components/layout/page-layout';


function BootCampsPageContent() {
  return (
    <div className="bg-muted/40">
      <div className="container mx-auto max-w-screen-lg px-4 py-12 md:py-20">
        <Card className="rounded-2xl shadow-lg">
          <CardHeader className="p-8 text-center">
            <h1 className="text-4xl font-bold tracking-tight md:text-5xl">Boot Camps & Summer Schools</h1>
            <p className="mt-4 text-lg text-muted-foreground">
              Agile management for short-term, intensive programs.
            </p>
          </CardHeader>
          <Image src="https://picsum.photos/seed/bootcamp/1200/400" alt="Coding Bootcamp" width={1200} height={400} className="w-full h-64 object-cover" data-ai-hint="coding bootcamp" />
          <CardContent className="p-8">
            <div className="prose max-w-none dark:prose-invert">
              <h2 className="text-2xl font-semibold">Introduction</h2>
              <p>
                MetricVision LMS is perfectly suited for the fast-paced environment of coding boot camps, summer schools, and other intensive training programs. Our platform simplifies lead management, admissions, billing, and student communication, allowing you to focus on delivering a high-impact learning experience.
              </p>
              
              <h2 className="text-2xl font-semibold mt-8">Key Features</h2>
              <ul className="not-prose space-y-3">
                  <li className="flex items-start gap-3"><CheckCircle className="h-5 w-5 text-primary mt-1 flex-shrink-0" /><span><strong>Lead & Application Funnel:</strong> Track prospective students from inquiry to enrollment with our integrated CRM features.</span></li>
                  <li className="flex items-start gap-3"><CheckCircle className="h-5 w-5 text-primary mt-1 flex-shrink-0" /><span><strong>Cohort Management:</strong> Easily manage multiple cohorts, schedules, and instructor assignments for different programs.</span></li>
                  <li className="flex items-start gap-3"><CheckCircle className="h-5 w-5 text-primary mt-1 flex-shrink-0" /><span><strong>Automated Billing & Invoicing:</strong> Set up payment plans, send automated invoices, and accept online payments securely.</span></li>
                  <li className="flex items-start gap-3"><CheckCircle className="h-5 w-5 text-primary mt-1 flex-shrink-0" /><span><strong>Student Progress Tracking:</strong> Monitor student performance on projects and assessments to provide timely feedback.</span></li>
              </ul>
              
              <h2 className="text-xl font-semibold mt-8">Call to Action</h2>
              <p>
                Streamline your boot camp's operations from end to end. Contact us to see how MetricVision LMS can help you scale your programs efficiently.
              </p>
              <div className="mt-6 text-center">
                <Button asChild size="lg">
                  <Link href="/contact">Book a Demo</Link>
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}


export default function BootCampsPage() {
    return (
        <PageLayout>
            <BootCampsPageContent />
        </PageLayout>
    )
}
