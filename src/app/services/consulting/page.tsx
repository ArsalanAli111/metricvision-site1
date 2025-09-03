
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import PageLayout from '@/components/layout/page-layout';


function ConsultingPageContent() {
  return (
    <div className="bg-muted/40">
      <div className="container mx-auto max-w-screen-lg px-4 py-12 md:py-20">
        <Card className="rounded-2xl shadow-lg">
          <CardHeader className="p-8 text-center">
            <h1 className="text-4xl font-bold tracking-tight md:text-5xl">Data Consulting</h1>
            <p className="mt-4 text-lg text-muted-foreground">
              Leverage our expertise to build a powerful data strategy for your institution.
            </p>
          </CardHeader>
          <CardContent className="p-8">
            <div className="prose max-w-none dark:prose-invert">
              <h2 className="text-2xl font-semibold">Introduction</h2>
              <p>
                Our Data Consulting service provides you with access to our team of data scientists and education intelligence experts. We help you identify the right KPIs for student success, structure your data for optimal analysis, and build a comprehensive data strategy that aligns with your institutional objectives.
              </p>
              
              <h2 className="text-2xl font-semibold mt-8">Details</h2>
              <p>
                Whether you're just starting your data journey or looking to optimize an existing analytics program, our consultants can provide invaluable guidance. We offer workshops, strategic planning sessions, and ongoing advisory services to help you navigate the complexities of data management and turn your information into a competitive advantage for your students and staff.
              </p>
              
              <h2 className="text-2xl font-semibold mt-8">Call to Action</h2>
              <p>
                Unlock the full potential of your institutional data. Schedule a free consultation with one of our experts to learn how MetricVision LMS's consulting services can help you achieve your goals.
              </p>
              <div className="mt-6 text-center">
                <Button asChild size="lg">
                  <Link href="/contact">Book a Consultation</Link>
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}


export default function ConsultingPage() {
    return (
        <PageLayout>
            <ConsultingPageContent />
        </PageLayout>
    )
}
