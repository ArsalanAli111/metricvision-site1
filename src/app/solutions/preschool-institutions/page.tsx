
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { CheckCircle } from 'lucide-react';
import Image from 'next/image';
import PageLayout from '@/components/layout/page-layout';


function PreschoolPageContent() {
  return (
    <div className="bg-muted/40">
      <div className="container mx-auto max-w-screen-lg px-4 py-12 md:py-20">
        <Card className="rounded-2xl shadow-lg">
          <CardHeader className="p-8 text-center">
            <h1 className="text-4xl font-bold tracking-tight md:text-5xl">Preschool Institutions</h1>
            <p className="mt-4 text-lg text-muted-foreground">
              Simple, secure, and engaging management for early childhood education.
            </p>
          </CardHeader>
          <Image src="https://picsum.photos/seed/preschool/1200/400" alt="Preschool children playing" width={1200} height={400} className="w-full h-64 object-cover" data-ai-hint="children playing" />
          <CardContent className="p-8">
            <div className="prose max-w-none dark:prose-invert">
              <h2 className="text-2xl font-semibold">Introduction</h2>
              <p>
                MetricVision LMS provides preschools, daycares, and early learning centers with an easy-to-use platform for managing daily operations and parent communication. Keep parents connected and simplify your administrative tasks with our intuitive tools.
              </p>
              
              <h2 className="text-2xl font-semibold mt-8">Key Features</h2>
              <ul className="not-prose space-y-3">
                  <li className="flex items-start gap-3"><CheckCircle className="h-5 w-5 text-primary mt-1 flex-shrink-0" /><span><strong>Parent Communication Hub:</strong> Share daily updates, photos, and messages with parents through a secure, private portal.</span></li>
                  <li className="flex items-start gap-3"><CheckCircle className="h-5 w-5 text-primary mt-1 flex-shrink-0" /><span><strong>Easy Billing & Payments:</strong> Automate tuition invoicing and accept online payments to make the billing process seamless for parents and staff.</span></li>
                  <li className="flex items-start gap-3"><CheckCircle className="h-5 w-5 text-primary mt-1 flex-shrink-0" /><span><strong>Attendance & Check-In/Out:</strong> Digitize your daily check-in and check-out process for enhanced security and record-keeping.</span></li>
                  <li className="flex items-start gap-3"><CheckCircle className="h-5 w-5 text-primary mt-1 flex-shrink-0" /><span><strong>Enrollment & Waitlist Management:</strong> Manage inquiries, applications, and waitlists from a single, organized dashboard.</span></li>
              </ul>
              
              <h2 className="text-xl font-semibold mt-8">Call to Action</h2>
              <p>
                Spend more time with the children and less on paperwork. Find out how MetricVision LMS can support your preschool by scheduling a friendly demo with our team.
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


export default function PreschoolPage() {
    return (
        <PageLayout>
            <PreschoolPageContent />
        </PageLayout>
    )
}
