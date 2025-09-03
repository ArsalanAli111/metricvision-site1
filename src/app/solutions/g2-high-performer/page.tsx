
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import Image from 'next/image';
import PageLayout from '@/components/layout/page-layout';

function G2HighPerformerPageContent() {
  return (
    <div className="bg-muted/40">
      <div className="container mx-auto max-w-screen-lg px-4 py-12 md:py-20">
        <Card className="rounded-2xl shadow-lg">
          <CardHeader className="p-8 text-center">
            <h1 className="text-4xl font-bold tracking-tight md:text-5xl">G2 High Performer</h1>
            <p className="mt-4 text-lg text-muted-foreground">
              Recognized by our users as a top-tier solution in the industry.
            </p>
          </CardHeader>
          <Image src="https://picsum.photos/seed/g2/1200/400" alt="G2 Crowd Badge" width={1200} height={400} className="w-full h-64 object-cover" data-ai-hint="award badge" />
          <CardContent className="p-8">
            <div className="prose max-w-none dark:prose-invert">
              <h2 className="text-2xl font-semibold">Introduction</h2>
              <p>
                MetricVision LMS is proud to be recognized as a High Performer on G2, the world's leading business software review platform. This award is based directly on feedback from our customers, highlighting our high customer satisfaction scores and strong market presence.
              </p>
              
              <h2 className="text-2xl font-semibold mt-8">Why This Matters</h2>
              <p>
                The G2 High Performer badge is not just an award; it's a testament to the value our customers find in our platform. It reflects our commitment to providing not only a powerful product but also exceptional customer support and a user-friendly experience. When you choose MetricVision LMS, you're choosing a partner trusted by your peers.
              </p>
              
              <h2 className="text-xl font-semibold mt-8">Call to Action</h2>
              <p>
                See what our users are saying about us on G2 and discover why we are a top-rated solution in educational technology.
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


export default function G2HighPerformerPage() {
    return (
        <PageLayout>
            <G2HighPerformerPageContent />
        </PageLayout>
    )
}
