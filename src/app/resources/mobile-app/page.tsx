
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import Image from 'next/image';
import PageLayout from '@/components/layout/page-layout';


function MobileAppPageContent() {
  return (
    <div className="bg-muted/40">
      <div className="container mx-auto max-w-screen-lg px-4 py-12 md:py-20">
        <Card className="rounded-2xl shadow-lg overflow-hidden">
            <div className="grid md:grid-cols-2 items-center">
                <div className="p-8 md:p-12">
                    <h1 className="text-4xl font-bold tracking-tight md:text-5xl">MetricVision LMS on the Go</h1>
                    <p className="mt-4 text-lg text-muted-foreground">
                        Access your most important metrics anytime, anywhere with the MetricVision LMS mobile app.
                    </p>
                    <p className="mt-6">
                        Stay on top of your institution's performance with our fully-featured mobile application for iOS and Android. Get real-time alerts, view dashboards, and share insights with your team, all from the palm of your hand.
                    </p>
                    <div className="mt-8 flex flex-wrap gap-4">
                        <Button size="lg" asChild><Link href="#">Download for iOS</Link></Button>
                        <Button size="lg" asChild><Link href="#">Download for Android</Link></Button>
                    </div>
                </div>
                <div className="hidden md:flex justify-center p-8">
                     <Image 
                        src="https://picsum.photos/seed/mobile-app/400/600"
                        alt="Mobile App Screenshot"
                        width={300}
                        height={600}
                        className="rounded-2xl shadow-lg"
                        data-ai-hint="mobile app screen"
                     />
                 </div>
            </div>
        </Card>
      </div>
    </div>
  );
}


export default function MobileAppPage() {
    return (
        <PageLayout>
            <MobileAppPageContent />
        </PageLayout>
    )
}
