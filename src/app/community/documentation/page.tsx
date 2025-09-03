
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import PageLayout from '@/components/layout/page-layout';


function DocumentationPageContent() {
  return (
    <div className="bg-muted/40">
      <div className="container mx-auto max-w-screen-lg px-4 py-12 md:py-20">
        <Card className="rounded-2xl shadow-lg">
          <CardHeader className="p-8 text-center">
            <h1 className="text-4xl font-bold tracking-tight md:text-5xl">Documentation</h1>
            <p className="mt-4 text-lg text-muted-foreground">
              Your comprehensive guide to using MetricVision LMS.
            </p>
          </CardHeader>
          <CardContent className="p-8">
            <div className="prose max-w-none dark:prose-invert">
              <h2 className="text-2xl font-semibold">Introduction</h2>
              <p>
                Welcome to the official MetricVision LMS documentation. Here you will find detailed information about every aspect of our platform, from initial setup and data integration to advanced features like AI-powered insights and custom report building.
              </p>
              
              <h2 className="text-2xl font-semibold mt-8">Getting Started</h2>
              <p>
                If you're new to MetricVision LMS, we recommend starting with our "Getting Started" guide. It provides a step-by-step walkthrough of setting up your account, connecting your first data source, and creating your first dashboard.
              </p>
              
              <h2 className="text-2xl font-semibold mt-8">API Reference</h2>
              <p>
                For developers, our API Reference provides comprehensive details on all available endpoints, allowing you to programmatically interact with MetricVision LMS to manage users, dashboards, and data.
              </p>

              <h2 className="text-2xl font-semibold mt-8">Call to Action</h2>
              <p>
                Ready to dive in? Explore our documentation to find the answers you need. If you can't find what you're looking for, please don't hesitate to reach out to our support team.
              </p>
              <div className="mt-6 text-center">
                <Button asChild size="lg">
                  <Link href="/resources/support">Explore Docs</Link>
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}


export default function DocumentationPage() {
    return (
        <PageLayout>
            <DocumentationPageContent />
        </PageLayout>
    )
}
