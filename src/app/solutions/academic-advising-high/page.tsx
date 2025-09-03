
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import Image from 'next/image';
import PageLayout from '@/components/layout/page-layout';

function AcademicAdvisingHighPageContent() {
  return (
    <div className="bg-muted/40">
      <div className="container mx-auto max-w-screen-lg px-4 py-12 md:py-20">
        <Card className="rounded-2xl shadow-lg">
          <CardHeader className="p-8 text-center">
            <h1 className="text-4xl font-bold tracking-tight md:text-5xl">Academic Advising – High Performer</h1>
            <p className="mt-4 text-lg text-muted-foreground">
              Recognized for high customer satisfaction in Academic Advising.
            </p>
          </CardHeader>
          <Image src="https://picsum.photos/seed/advising/1200/400" alt="Advisor with student" width={1200} height={400} className="w-full h-64 object-cover" data-ai-hint="advisor student" />
          <CardContent className="p-8">
            <div className="prose max-w-none dark:prose-invert">
              <h2 className="text-2xl font-semibold">Introduction</h2>
              <p>
                MetricVision LMS is honored to be named a High Performer in Academic Advising. This distinction is based on genuine user reviews and reflects our commitment to providing a tool that advisors and students love to use. High performers are recognized for their ease of use, quality of support, and user-friendly features.
              </p>
              
              <h2 className="text-2xl font-semibold mt-8">Our Approach to Advising</h2>
              <p>
                We believe that effective academic advising is at the heart of student success. Our platform provides advisors with a 360-degree view of each student, including academic progress, attendance, and communication logs. With powerful degree audit tools and proactive alerts, advisors can intervene at the right time to keep students on track for graduation.
              </p>
              
              <h2 className="text-2xl font-semibold mt-8">Call to Action</h2>
              <p>
                Join the growing number of institutions that trust MetricVision LMS for academic advising. See for yourself why our users rate us so highly.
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


export default function AcademicAdvisingHighPage() {
    return (
        <PageLayout>
            <AcademicAdvisingHighPageContent />
        </PageLayout>
    )
}
