
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import PageLayout from '@/components/layout/page-layout';


function BecomeAPartnerPageContent() {
  return (
    <div className="bg-muted/40">
      <div className="container mx-auto max-w-screen-lg px-4 py-12 md:py-20">
        <Card className="rounded-2xl shadow-lg">
          <CardHeader className="p-8 text-center">
            <h1 className="text-4xl font-bold tracking-tight md:text-5xl">Become a MetricVision Partner</h1>
            <p className="mt-4 text-lg text-muted-foreground">
              Join us in our mission to empower businesses with data.
            </p>
          </CardHeader>
          <CardContent className="p-8">
            <div className="prose max-w-none dark:prose-invert">
              <h2 className="text-2xl font-semibold">Why Partner with Us?</h2>
              <p>
                Partnering with MetricVision LMS allows you to expand your service offerings, reach new customers, and grow your revenue. We provide the technology, support, and resources you need to succeed in the fast-growing world of data analytics.
              </p>

              <h2 className="text-2xl font-semibold mt-8">Submit Your Application</h2>
              <p>
                Interested in becoming a partner? Fill out the form below, and our partnership team will get in touch with you to discuss the next steps.
              </p>
              
              <form className="mt-6 space-y-4 not-prose">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2"><Label htmlFor="companyName">Company Name</Label><Input id="companyName" placeholder="Your Company Inc." /></div>
                  <div className="space-y-2"><Label htmlFor="website">Website</Label><Input id="website" placeholder="https://yourcompany.com" /></div>
                </div>
                <div className="space-y-2"><Label htmlFor="contactName">Contact Name</Label><Input id="contactName" placeholder="Your Name" /></div>
                <div className="space-y-2"><Label htmlFor="contactEmail">Contact Email</Label><Input id="contactEmail" type="email" placeholder="your.name@company.com" /></div>
                <div className="space-y-2"><Label htmlFor="message">Tell us about your business</Label><Textarea id="message" placeholder="Describe your services and why you want to partner with MetricVision LMS." /></div>
                <Button type="submit" size="lg">Submit Application</Button>
              </form>

            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}


export default function BecomeAPartnerPage() {
    return (
        <PageLayout>
            <BecomeAPartnerPageContent />
        </PageLayout>
    )
}
