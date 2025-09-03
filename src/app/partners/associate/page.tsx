
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import PageLayout from '@/components/layout/page-layout';


function AssociatePartnerPageContent() {
  return (
    <div className="bg-muted/40">
      <div className="container mx-auto max-w-screen-lg px-4 py-12 md:py-20">
        <Card className="rounded-2xl shadow-lg">
          <CardHeader className="p-8 text-center">
            <h1 className="text-4xl font-bold tracking-tight md:text-5xl">Associate Partner Program</h1>
            <p className="mt-4 text-lg text-muted-foreground">
              Start your journey with MetricVision's partner ecosystem.
            </p>
          </CardHeader>
          <CardContent className="p-8">
            <div className="prose max-w-none dark:prose-invert">
              <h2 className="text-2xl font-semibold">Introduction</h2>
              <p>
                The Associate Partner Program is the perfect entry point for businesses looking to align with MetricVision LMS. This program provides you with the essential tools, resources, and support to start offering our data solutions to your clients.
              </p>
              
              <h2 className="text-2xl font-semibold mt-8">Details</h2>
              <p>
                As an Associate Partner, you'll get access to our partner portal, sales and marketing materials, and foundational training. It's a great way to begin building a practice around MetricVision LMS and grow your business with the support of an industry leader.
              </p>
              
              <h2 className="text-2xl font-semibold mt-8">Call to Action</h2>
              <p>
                Ready to join our growing network of partners? Sign up today to become a MetricVision LMS Associate Partner.
              </p>
              <div className="mt-6 text-center">
                <Button asChild size="lg">
                  <Link href="/partners/become-a-partner">Become a Partner</Link>
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}


export default function AssociatePartnerPage() {
    return (
        <PageLayout>
            <AssociatePartnerPageContent />
        </PageLayout>
    )
}
