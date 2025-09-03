
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { CheckCircle } from 'lucide-react';
import Image from 'next/image';
import PageLayout from '@/components/layout/page-layout';


function FaithBasedSchoolsPageContent() {
  return (
    <div className="bg-muted/40">
      <div className="container mx-auto max-w-screen-lg px-4 py-12 md:py-20">
        <Card className="rounded-2xl shadow-lg">
          <CardHeader className="p-8 text-center">
            <h1 className="text-4xl font-bold tracking-tight md:text-5xl">Faith-Based Schools</h1>
            <p className="mt-4 text-lg text-muted-foreground">
              Management software that understands your unique mission.
            </p>
          </CardHeader>
           <Image src="https://picsum.photos/seed/faith/1200/400" alt="School with a steeple" width={1200} height={400} className="w-full h-64 object-cover" data-ai-hint="church school" />
          <CardContent className="p-8">
            <div className="prose max-w-none dark:prose-invert">
              <h2 className="text-2xl font-semibold">Introduction</h2>
              <p>
                MetricVision LMS provides a tailored management solution for faith-based schools, combining powerful academic and administrative tools with features that support your community and mission. Our platform is designed to handle the specific needs of religious educational institutions.
              </p>
              
              <h2 className="text-2xl font-semibold mt-8">Key Features</h2>
               <ul className="not-prose space-y-3">
                <li className="flex items-start gap-3"><CheckCircle className="h-5 w-5 text-primary mt-1 flex-shrink-0" /><span><strong>Family & Household Management:</strong> Track family relationships, manage sibling enrollments, and centralize communication for the entire household.</span></li>
                <li className="flex items-start gap-3"><CheckCircle className="h-5 w-5 text-primary mt-1 flex-shrink-0" /><span><strong>Donations & Fundraising Module:</strong> Manage fundraising campaigns, accept online donations, and track contributions from your community.</span></li>
                <li className="flex items-start gap-3"><CheckCircle className="h-5 w-5 text-primary mt-1 flex-shrink-0" /><span><strong>Integrated Communication:</strong> Send targeted emails, texts, and portal messages to families, staff, and specific groups within your community.</span></li>
                <li className="flex items-start gap-3"><CheckCircle className="h-5 w-5 text-primary mt-1 flex-shrink-0" /><span><strong>Tuition & Fee Management:</strong> Handle complex tuition agreements, scholarships, and financial aid with our flexible billing system.</span></li>
              </ul>
              
              <h2 className="text-xl font-semibold mt-8">Call to Action</h2>
              <p>
                Support your school's mission with a platform built to understand your needs. Contact us for a consultation to see how MetricVision LMS can serve your faith-based community.
              </p>
              <div className="mt-6 text-center">
                <Button asChild size="lg">
                  <Link href="/contact">Learn More</Link>
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}


export default function FaithBasedSchoolsPage() {
    return (
        <PageLayout>
            <FaithBasedSchoolsPageContent />
        </PageLayout>
    )
}
