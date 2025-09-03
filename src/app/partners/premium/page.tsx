
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import PageLayout from '@/components/layout/page-layout';


function PremiumPartnerPageContent() {
  return (
    <div className="bg-muted/40">
      <div className="container mx-auto max-w-screen-lg px-4 py-12 md:py-20">
        <Card className="rounded-2xl shadow-lg">
          <CardHeader className="p-8 text-center">
            <h1 className="text-4xl font-bold tracking-tight md:text-5xl">Premium Partner Program</h1>
            <p className="mt-4 text-lg text-muted-foreground">
              Grow your business with advanced tools and support.
            </p>
          </CardHeader>
          <CardContent className="p-8">
            <div className="prose max-w-none dark:prose-invert">
              <h2 className="text-2xl font-semibold">Introduction</h2>
              <p>
                Our Premium Partner Program is designed for businesses that are committed to delivering exceptional data solutions using MetricVision LMS. This tier offers enhanced benefits, training, and support to help you scale your services and customer base.
              </p>
              
              <h2 className="text-2xl font-semibold mt-8">Details</h2>
              <p>
                Premium partners gain access to advanced product training, certification programs, and priority technical support. You'll also be featured in our partner directory and have opportunities to participate in joint marketing campaigns and webinars, helping you reach a wider audience.
              </p>
              
              <h2 className="text-2xl font-semibold mt-8">Call to Action</h2>
              <p>
                Elevate your partnership with MetricVision LMS. Learn more about the requirements and benefits of our Premium Partner Program.
              </p>
              <div className="mt-6 text-center">
                <Button asChild size="lg">
                  <Link href="/partners/become-a-partner">Learn More & Apply</Link>
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}


export default function PremiumPartnerPage() {
    return (
        <PageLayout>
            <PremiumPartnerPageContent />
        </PageLayout>
    )
}
