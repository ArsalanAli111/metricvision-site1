
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import PageLayout from '@/components/layout/page-layout';


function OemPageContent() {
  return (
    <div className="bg-muted/40">
      <div className="container mx-auto max-w-screen-lg px-4 py-12 md:py-20">
        <Card className="rounded-2xl shadow-lg">
          <CardHeader className="p-8 text-center">
            <h1 className="text-4xl font-bold tracking-tight md:text-5xl">MetricVision LMS OEM</h1>
            <p className="mt-4 text-lg text-muted-foreground">
              Embed powerful analytics directly into your own application.
            </p>
          </CardHeader>
          <CardContent className="p-8">
            <div className="prose max-w-none dark:prose-invert">
              <h2 className="text-2xl font-semibold">Introduction</h2>
              <p>
                The MetricVision LMS OEM (Original Equipment Manufacturer) program allows you to embed our powerful analytics and dashboarding capabilities directly into your own software products. Provide world-class data visualization to your customers under your own brand.
              </p>
              
              <h2 className="text-2xl font-semibold mt-8">Details</h2>
              <p>
                Our OEM solution is a white-label, fully embeddable analytics platform that includes robust APIs for seamless integration. You can customize the look and feel to match your brand, manage users programmatically, and deliver a powerful, data-rich experience to your end-users without the cost and complexity of building an analytics solution from scratch.
              </p>
              
              <h2 className="text-2xl font-semibold mt-8">Call to Action</h2>
              <p>
                Ready to enhance your product with best-in-class analytics? Contact our OEM sales team to get a demo and discuss licensing options.
              </p>
              <div className="mt-6 text-center">
                <Button asChild size="lg">
                  <Link href="/contact">Request OEM Demo</Link>
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}


export default function OemPage() {
    return (
        <PageLayout>
            <OemPageContent />
        </PageLayout>
    )
}
