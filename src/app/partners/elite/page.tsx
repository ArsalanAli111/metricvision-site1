
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import PageLayout from '@/components/layout/page-layout';


function ElitePartnerPageContent() {
  return (
    <div className="bg-muted/40">
      <div className="container mx-auto max-w-screen-lg px-4 py-12 md:py-20">
        <Card className="rounded-2xl shadow-lg">
          <CardHeader className="p-8 text-center">
            <h1 className="text-4xl font-bold tracking-tight md:text-5xl">Elite Partner Program</h1>
            <p className="mt-4 text-lg text-muted-foreground">
              The highest level of partnership with MetricVision LMS.
            </p>
          </CardHeader>
          <CardContent className="p-8">
            <div className="prose max-w-none dark:prose-invert">
              <h2 className="text-2xl font-semibold">Introduction</h2>
              <p>
                The MetricVision LMS Elite Partner Program is reserved for our most dedicated and strategic partners. Elite partners work closely with our core team on product development, go-to-market strategies, and co-selling opportunities, representing the pinnacle of collaboration.
              </p>

              <h2 className="text-2xl font-semibold mt-8">Details and Benefits</h2>
              <p>
                Elite partners receive unparalleled support, including dedicated account managers, direct access to our engineering team, and significant co-marketing funds. This tier is ideal for large consulting firms, technology providers, and value-added resellers who are deeply integrated into the data analytics ecosystem.
              </p>

              <h2 className="text-2xl font-semibold mt-8">Call to Action</h2>
              <p>
                If you believe your organization has what it takes to become an Elite Partner, we invite you to start a conversation with our partnership team.
              </p>
              <div className="mt-6 text-center">
                <Button asChild size="lg">
                  <Link href="/contact">Contact Partner Team</Link>
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}


export default function ElitePartnerPage() {
    return (
        <PageLayout>
            <ElitePartnerPageContent />
        </PageLayout>
    )
}
