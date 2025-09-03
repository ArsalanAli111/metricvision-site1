
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import PageLayout from '@/components/layout/page-layout';


function IntegrationPageContent() {
  return (
    <div className="bg-muted/40">
      <div className="container mx-auto max-w-screen-lg px-4 py-12 md:py-20">
        <Card className="rounded-2xl shadow-lg">
          <CardHeader className="p-8 text-center">
            <h1 className="text-4xl font-bold tracking-tight md:text-5xl">Data Integration</h1>
            <p className="mt-4 text-lg text-muted-foreground">
              Connect all your data sources into one unified view.
            </p>
          </CardHeader>
          <CardContent className="p-8">
            <div className="prose max-w-none dark:prose-invert">
              <h2 className="text-2xl font-semibold">Introduction</h2>
              <p>
                MetricVision LMS's Integration service simplifies the process of connecting disparate data sources. From student information systems and learning management systems to spreadsheets, we help you consolidate all your information into a single, cohesive dashboard for holistic analysis.
              </p>
              
              <h2 className="text-2xl font-semibold mt-8">Details</h2>
              <p>
                Our platform supports a wide range of native connectors, and our team can build custom integrations for your proprietary systems. We ensure data is synced reliably and securely, providing you with a real-time, accurate view of your institutional performance across all departments and platforms.
              </p>
              
              <h2 className="text-2xl font-semibold mt-8">Call to Action</h2>
              <p>
                Ready to break down your data silos? Explore our supported integrations or contact us to discuss your custom integration needs.
              </p>
              <div className="mt-6 text-center">
                <Button asChild size="lg">
                  <Link href="/contact">Explore Integrations</Link>
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}


export default function IntegrationPage() {
    return (
        <PageLayout>
            <IntegrationPageContent />
        </PageLayout>
    )
}
