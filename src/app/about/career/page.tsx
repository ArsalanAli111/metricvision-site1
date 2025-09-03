
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import PageLayout from '@/components/layout/page-layout';

function CareerPageContent() {
    const jobs = [
        { title: 'Senior Frontend Engineer', location: 'Remote', department: 'Engineering' },
        { title: 'Data Scientist', location: 'New York, NY', department: 'Product' },
        { title: 'Customer Success Manager', location: 'Remote', department: 'Sales' },
        { title: 'Content Marketing Manager', location: 'San Francisco, CA', department: 'Marketing' },
    ];
  return (
    <div className="bg-muted/40">
      <div className="container mx-auto max-w-screen-lg px-4 py-12 md:py-20">
        <Card className="rounded-2xl shadow-lg">
          <CardHeader className="p-8 text-center">
            <h1 className="text-4xl font-bold tracking-tight md:text-5xl">Careers at MetricVision LMS</h1>
            <p className="mt-4 text-lg text-muted-foreground">
              Join our mission to help the world make better decisions with data.
            </p>
          </CardHeader>
          <CardContent className="p-8">
            <h2 className="text-2xl font-semibold mb-6 text-center">Open Positions</h2>
            <div className="divide-y rounded-lg border">
                {jobs.map(job => (
                    <div key={job.title} className="grid grid-cols-3 items-center p-4">
                        <div className="col-span-2">
                            <p className="font-bold">{job.title}</p>
                            <p className="text-sm text-muted-foreground">{job.department} &middot; {job.location}</p>
                        </div>
                        <div className="text-right">
                            <Button asChild><Link href="#">Apply</Link></Button>
                        </div>
                    </div>
                ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}


export default function CareerPage() {
    return (
        <PageLayout>
            <CareerPageContent />
        </PageLayout>
    )
}
