
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import PageLayout from '@/components/layout/page-layout';


function LicensingPageContent() {
  return (
    <div className="bg-muted/40">
      <div className="container mx-auto max-w-screen-lg px-4 py-12 md:py-20">
        <Card className="rounded-2xl shadow-lg">
          <CardHeader className="p-8 text-center">
            <h1 className="text-4xl font-bold tracking-tight md:text-5xl">Open Source Licensing</h1>
            <p className="mt-4 text-lg text-muted-foreground">
              Understanding our commitment to the open-source community.
            </p>
          </CardHeader>
          <CardContent className="p-8">
            <div className="prose max-w-none dark:prose-invert">
              <h2 className="text-2xl font-semibold">Introduction</h2>
              <p>
                MetricVision LMS is built upon a foundation of powerful open-source technologies. We believe in the power of community and are committed to contributing back. This page provides clarity on the licenses of the software we use and our own licensing policies.
              </p>
              
              <h2 className="text-2xl font-semibold mt-8">Our Core Components</h2>
              <p>
                While the MetricVision LMS platform itself is a commercial product, certain components, libraries, and tools we develop may be released under permissive open-source licenses like MIT or Apache 2.0. We do this to foster innovation and allow the community to benefit from our work.
              </p>
              
              <h2 className="text-2xl font-semibold mt-8">Third-Party Libraries</h2>
              <p>
                Our platform incorporates various third-party open-source libraries. We maintain a full list of these libraries and their respective licenses. We are diligent in ensuring our use complies with all licensing terms.
              </p>
              
              <h2 className="text-2xl font-semibold mt-8">Call to Action</h2>
              <p>
                For a detailed list of dependencies or for any questions regarding our licensing, please contact our legal team.
              </p>
              <div className="mt-6 text-center">
                <Button asChild size="lg">
                  <Link href="/contact">Contact Legal</Link>
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}


export default function LicensingPage() {
    return (
        <PageLayout>
            <LicensingPageContent />
        </PageLayout>
    )
}
