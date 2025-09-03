
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import PageLayout from '@/components/layout/page-layout';


function CorporatePageContent() {
  return (
    <div className="bg-muted/40">
      <div className="container mx-auto max-w-screen-lg px-4 py-12 md:py-20">
        <Card className="rounded-2xl shadow-lg">
          <CardHeader className="p-8 text-center">
            <h1 className="text-4xl font-bold tracking-tight md:text-5xl">Corporate Information</h1>
            <p className="mt-4 text-lg text-muted-foreground">
              Learn about our governance, investors, and corporate responsibility.
            </p>
          </CardHeader>
          <CardContent className="p-8">
            <div className="prose max-w-none dark:prose-invert">
              <h2 className="text-2xl font-semibold">Our Governance</h2>
              <p>
                MetricVision LMS is committed to the highest standards of corporate governance. Our board of directors and leadership team are dedicated to ensuring ethical conduct, transparency, and accountability in all our operations.
              </p>
              
              <h2 className="text-2xl font-semibold mt-8">Investor Relations</h2>
              <p>
                We are proud to be backed by leading venture capital firms who share our vision for a data-driven world. For investor inquiries, financial reports, and other related information, please contact our investor relations department.
              </p>
              
              <h2 className="text-2xl font-semibold mt-8">Corporate Social Responsibility</h2>
              <p>
                We believe in using our platform and resources for good. MetricVision LMS offers special pricing for non-profit organizations and educational institutions. We also encourage our employees to volunteer in their communities.
              </p>
              
              <div className="mt-8 text-center">
                <Button asChild size="lg">
                  <Link href="/contact">Contact Us</Link>
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}


export default function CorporatePage() {
    return (
        <PageLayout>
            <CorporatePageContent />
        </PageLayout>
    )
}
