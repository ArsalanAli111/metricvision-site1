
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Calendar, MapPin } from 'lucide-react';
import PageLayout from '@/components/layout/page-layout';


function EventsPageContent() {
    const events = [
        { title: 'Data & AI Summit 2024', date: 'November 5-7, 2024', location: 'San Francisco, CA', description: 'Join us at the largest data and AI conference in the world. Visit our booth #123!' },
        { title: 'Webinar: Building a Data-Driven Culture', date: 'November 20, 2024', location: 'Online', description: 'A free webinar on how to foster a data-driven culture within your organization.' },
        { title: 'MetricVision LMS User Conference', date: 'December 10-12, 2024', location: 'Virtual Event', description: 'Our annual user conference, featuring product updates, customer stories, and training sessions.' }
    ];
  return (
    <div className="bg-muted/40">
      <div className="container mx-auto max-w-screen-lg px-4 py-12 md:py-20">
        <Card className="rounded-2xl shadow-lg">
          <CardHeader className="p-8 text-center">
            <h1 className="text-4xl font-bold tracking-tight md:text-5xl">Events</h1>
            <p className="mt-4 text-lg text-muted-foreground">
              Connect with the MetricVision LMS team at these upcoming events.
            </p>
          </CardHeader>
          <CardContent className="p-8">
            <div className="space-y-6">
                {events.map(event => (
                    <Card key={event.title} className="p-6">
                        <CardTitle className="text-2xl">{event.title}</CardTitle>
                        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-muted-foreground my-2">
                            <div className="flex items-center gap-1.5"><Calendar className="h-4 w-4" /> <span>{event.date}</span></div>
                            <div className="flex items-center gap-1.5"><MapPin className="h-4 w-4" /> <span>{event.location}</span></div>
                        </div>
                        <CardDescription>{event.description}</CardDescription>
                        <Button variant="secondary" className="mt-4">Learn More</Button>
                    </Card>
                ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}


export default function EventsPage() {
    return (
        <PageLayout>
            <EventsPageContent />
        </PageLayout>
    )
}
