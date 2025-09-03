
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { CheckCircle } from 'lucide-react';
import Image from 'next/image';
import PageLayout from '@/components/layout/page-layout';


function CollegeManagementPageContent() {
  return (
    <div className="bg-muted/40">
      <div className="container mx-auto max-w-screen-lg px-4 py-12 md:py-20">
        <Card className="rounded-2xl shadow-lg">
          <CardHeader className="p-8 text-center">
            <h1 className="text-4xl font-bold tracking-tight md:text-5xl">College Management</h1>
            <p className="mt-4 text-lg text-muted-foreground">
              Integrated tools for community colleges and further education.
            </p>
          </CardHeader>
           <Image src="https://picsum.photos/seed/college/1200/400" alt="College Students" width={1200} height={400} className="w-full h-64 object-cover" data-ai-hint="college students" />
          <CardContent className="p-8">
            <div className="prose max-w-none dark:prose-invert">
              <h2 className="text-2xl font-semibold">Introduction</h2>
              <p>
                MetricVision LMS provides a flexible and powerful management system for colleges, designed to handle everything from admissions and enrollment to academic advising and workforce development tracking. Our platform helps colleges stay agile and responsive to the needs of their students and community.
              </p>
              
              <h2 className="text-2xl font-semibold mt-8">Key Features</h2>
              <ul className="not-prose space-y-3">
                  <li className="flex items-start gap-3"><CheckCircle className="h-5 w-5 text-primary mt-1 flex-shrink-0" /><span><strong>Admissions & Enrollment:</strong> Manage applications, acceptances, and registration with a streamlined, user-friendly workflow.</span></li>
                  <li className="flex items-start gap-3"><CheckCircle className="h-5 w-5 text-primary mt-1 flex-shrink-0" /><span><strong>Academic Advising Tools:</strong> Equip advisors with degree audit tools, progress tracking, and communication logs to guide students effectively.</span></li>
                  <li className="flex items-start gap-3"><CheckCircle className="h-5 w-5 text-primary mt-1 flex-shrink-0" /><span><strong>Continuing Education Management:</strong> Handle non-credit courses, certificate programs, and corporate training with ease.</span></li>
                  <li className="flex items-start gap-3"><CheckCircle className="h-5 w-5 text-primary mt-1 flex-shrink-0" /><span><strong>Financial & Billing Integration:</strong> Simplify fee assessment, payment plans, and financial aid management for students.</span></li>
              </ul>

              <h2 className="text-xl font-semibold mt-8">Call to Action</h2>
              <p>
                Discover how MetricVision LMS can unify your college's operations. Get in touch with us to explore the features and see a live demo of our platform.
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


export default function CollegeManagementPage() {
    return (
        <PageLayout>
            <CollegeManagementPageContent />
        </PageLayout>
    )
}
