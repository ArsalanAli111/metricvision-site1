
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import PageLayout from '@/components/layout/page-layout';


function ImplementationPageContent() {
  return (
    <div className="bg-muted/40">
      <div className="container mx-auto max-w-screen-lg px-4 py-12 md:py-20">
        <Card className="rounded-2xl shadow-lg">
          <CardHeader className="p-8 text-center">
            <h1 className="text-4xl font-bold tracking-tight md:text-5xl">Implementation Services</h1>
            <p className="mt-4 text-lg text-muted-foreground">
              Seamlessly integrate MetricVision LMS into your workflow with our expert support.
            </p>
          </CardHeader>
          <CardContent className="p-8">
            <div className="prose max-w-none dark:prose-invert">
              <h2 className="text-2xl font-semibold">Introduction</h2>
              <p>
                Our Implementation service ensures that MetricVision LMS is set up, configured, and integrated perfectly within your existing technology stack. We understand that every institution is unique, and our team is dedicated to providing a tailored setup experience that aligns with your specific goals and operational needs.
              </p>
              
              <h2 className="text-2xl font-semibold mt-8">Details</h2>
              <p>
                The implementation process is managed by our team of experienced data engineers and project managers. We handle everything from data source integration and dashboard configuration to user training and initial report setup. Our goal is to get you and your team up and running as quickly and efficiently as possible, ensuring you get maximum value from day one.
              </p>
              
              <h2 className="text-2xl font-semibold mt-8">Call to Action</h2>
              <p>
                Ready to get started? Contact our sales team to discuss your implementation needs and get a personalized quote. Let us handle the technical details so you can focus on what matters most: your data and student success.
              </p>
              <div className="mt-6 text-center">
                <Button asChild size="lg">
                  <Link href="/contact">Contact Sales</Link>
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}


export default function ImplementationPage() {
    return (
        <PageLayout>
            <ImplementationPageContent />
        </PageLayout>
    )
}
