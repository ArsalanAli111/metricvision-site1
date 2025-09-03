
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import Image from 'next/image';
import PageLayout from '@/components/layout/page-layout';

function AdmissionsEnrollmentPageContent() {
  return (
    <div className="bg-muted/40">
      <div className="container mx-auto max-w-screen-lg px-4 py-12 md:py-20">
        <Card className="rounded-2xl shadow-lg">
          <CardHeader className="p-8 text-center">
            <h1 className="text-4xl font-bold tracking-tight md:text-5xl">Admissions and Enrollment Management – High Performer</h1>
            <p className="mt-4 text-lg text-muted-foreground">
              Recognized for excellence in streamlining the admissions process.
            </p>
          </CardHeader>
           <Image src="https://picsum.photos/seed/admissions/1200/400" alt="Student receiving acceptance letter" width={1200} height={400} className="w-full h-64 object-cover" data-ai-hint="student acceptance" />
          <CardContent className="p-8">
            <div className="prose max-w-none dark:prose-invert">
              <h2 className="text-2xl font-semibold">Introduction</h2>
              <p>
                MetricVision LMS has been recognized as a High Performer in Admissions and Enrollment Management. This is awarded to products with high customer satisfaction scores, demonstrating that our users love the ease and efficiency our platform brings to the entire admissions lifecycle.
              </p>
              
              <h2 className="text-2xl font-semibold mt-8">How We Help</h2>
              <p>
                Our platform simplifies every step of the admissions process, from initial inquiry and application processing to final enrollment. With customizable application forms, automated communication workflows, and a centralized document management system, we empower admissions teams to work more efficiently and create a seamless experience for prospective students.
              </p>
              
              <h2 className="text-xl font-semibold mt-8">Call to Action</h2>
              <p>
                Transform your admissions workflow with an award-winning platform. Let us show you how MetricVision LMS can help you reach your enrollment goals.
              </p>
              <div className="mt-6 text-center">
                <Button asChild size="lg">
                  <Link href="/contact">Schedule a Consultation</Link>
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}


export default function AdmissionsEnrollmentPage() {
    return (
        <PageLayout>
            <AdmissionsEnrollmentPageContent />
        </PageLayout>
    )
}
