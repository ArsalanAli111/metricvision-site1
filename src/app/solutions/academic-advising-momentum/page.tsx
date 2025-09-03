
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import Image from 'next/image';
import PageLayout from '@/components/layout/page-layout';

function AcademicAdvisingMomentumPageContent() {
  return (
    <div className="bg-muted/40">
      <div className="container mx-auto max-w-screen-lg px-4 py-12 md:py-20">
        <Card className="rounded-2xl shadow-lg">
          <CardHeader className="p-8 text-center">
            <h1 className="text-4xl font-bold tracking-tight md:text-5xl">Academic Advising – Momentum Leader</h1>
            <p className="mt-4 text-lg text-muted-foreground">
              Recognized for our rapid growth and high user satisfaction in academic advising.
            </p>
          </CardHeader>
          <Image src="https://picsum.photos/seed/momentum/1200/400" alt="Momentum graph" width={1200} height={400} className="w-full h-64 object-cover" data-ai-hint="arrow up graph" />
          <CardContent className="p-8">
            <div className="prose max-w-none dark:prose-invert">
              <h2 className="text-2xl font-semibold">Introduction</h2>
              <p>
                MetricVision LMS is proud to be named a Momentum Leader in the Academic Advising category. This award recognizes products that are on a high-growth trajectory based on user satisfaction scores, employee growth, and digital presence. It signifies that our product is innovating and making a significant impact in the market.
              </p>
              
              <h2 className="text-2xl font-semibold mt-8">What This Means for You</h2>
              <p>
                Choosing a Momentum Leader means you're investing in a forward-thinking platform that is continuously evolving to meet the needs of modern educational institutions. Our commitment to innovation ensures you'll always have access to cutting-edge tools for academic advising, degree planning, and student success monitoring.
              </p>
              
              <h2 className="text-2xl font-semibold mt-8">Call to Action</h2>
              <p>
                Experience the momentum. See why so many institutions are choosing MetricVision LMS for their academic advising needs.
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


export default function AcademicAdvisingMomentumPage() {
    return (
        <PageLayout>
            <AcademicAdvisingMomentumPageContent />
        </PageLayout>
    )
}
