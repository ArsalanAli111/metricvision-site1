
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { CheckCircle } from 'lucide-react';
import Image from 'next/image';
import PageLayout from '@/components/layout/page-layout';


function MusicSchoolsPageContent() {
  return (
    <div className="bg-muted/40">
      <div className="container mx-auto max-w-screen-lg px-4 py-12 md:py-20">
        <Card className="rounded-2xl shadow-lg">
          <CardHeader className="p-8 text-center">
            <h1 className="text-4xl font-bold tracking-tight md:text-5xl">Music Schools</h1>
            <p className="mt-4 text-lg text-muted-foreground">
              Harmonize your administration with software for music education.
            </p>
          </CardHeader>
           <Image src="https://picsum.photos/seed/music/1200/400" alt="Person playing piano" width={1200} height={400} className="w-full h-64 object-cover" data-ai-hint="piano music" />
          <CardContent className="p-8">
            <div className="prose max-w-none dark:prose-invert">
              <h2 className="text-2xl font-semibold">Introduction</h2>
              <p>
                MetricVision LMS provides music and performing arts schools with a dedicated platform to manage private lessons, group classes, scheduling, and billing. Our software simplifies the unique administrative challenges of music education so you can focus on teaching.
              </p>
              
              <h2 className="text-2xl font-semibold mt-8">Key Features</h2>
              <ul className="not-prose space-y-3">
                  <li className="flex items-start gap-3"><CheckCircle className="h-5 w-5 text-primary mt-1 flex-shrink-0" /><span><strong>Individual & Group Scheduling:</strong> Easily manage complex schedules for private lessons, group classes, and ensembles with our intuitive calendar.</span></li>
                  <li className="flex items-start gap-3"><CheckCircle className="h-5 w-5 text-primary mt-1 flex-shrink-0" /><span><strong>Recital & Event Management:</strong> Organize recitals, concerts, and events, manage registrations, and communicate with participants.</span></li>
                  <li className="flex items-start gap-3"><CheckCircle className="h-5 w-5 text-primary mt-1 flex-shrink-0" /><span><strong>Automated Billing & Recurring Payments:</strong> Set up automated monthly billing for lessons, send reminders, and track payments.</span></li>
                  <li className="flex items-start gap-3"><CheckCircle className="h-5 w-5 text-primary mt-1 flex-shrink-0" /><span><strong>Teacher & Room Management:</strong> Assign teachers to students and classes, and manage room bookings to avoid conflicts.</span></li>
              </ul>
              
              <h2 className="text-xl font-semibold mt-8">Call to Action</h2>
              <p>
                Conduct your school's operations flawlessly. Contact us to learn how MetricVision LMS can orchestrate your success.
              </p>
              <div className="mt-6 text-center">
                <Button asChild size="lg">
                  <Link href="/contact">Schedule a Demo</Link>
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}


export default function MusicSchoolsPage() {
    return (
        <PageLayout>
            <MusicSchoolsPageContent />
        </PageLayout>
    )
}
