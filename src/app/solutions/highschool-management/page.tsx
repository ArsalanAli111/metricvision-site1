
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { CheckCircle } from 'lucide-react';
import Image from 'next/image';
import PageLayout from '@/components/layout/page-layout';


function HighschoolManagementPageContent() {
  return (
    <div className="bg-muted/40">
      <div className="container mx-auto max-w-screen-lg px-4 py-12 md:py-20">
        <Card className="rounded-2xl shadow-lg">
          <CardHeader className="p-8 text-center">
            <h1 className="text-4xl font-bold tracking-tight md:text-5xl">High School Management</h1>
            <p className="mt-4 text-lg text-muted-foreground">
              Streamline administration and enhance the student experience.
            </p>
          </CardHeader>
           <Image src="https://picsum.photos/seed/highschool/1200/400" alt="High School" width={1200} height={400} className="w-full h-64 object-cover" data-ai-hint="high school students" />
          <CardContent className="p-8">
            <div className="prose max-w-none dark:prose-invert">
              <h2 className="text-2xl font-semibold">Introduction</h2>
              <p>
                MetricVision LMS offers a dedicated solution for high schools to manage academic and administrative tasks efficiently. Our platform connects administrators, teachers, students, and parents in a single, secure environment, fostering communication and supporting student success.
              </p>
              
              <h2 className="text-2xl font-semibold mt-8">Key Features</h2>
               <ul className="not-prose space-y-3">
                <li className="flex items-start gap-3"><CheckCircle className="h-5 w-5 text-primary mt-1 flex-shrink-0" /><span><strong>Attendance & Gradebook:</strong> Empower teachers with intuitive tools for tracking attendance and managing grades, with real-time updates for parents and students.</span></li>
                <li className="flex items-start gap-3"><CheckCircle className="h-5 w-5 text-primary mt-1 flex-shrink-0" /><span><strong>Parent & Student Portals:</strong> Provide secure access to grades, assignments, attendance records, and school announcements.</span></li>
                <li className="flex items-start gap-3"><CheckCircle className="h-5 w-5 text-primary mt-1 flex-shrink-0" /><span><strong>Discipline & Behavior Tracking:</strong> Log and manage student conduct, automate notifications, and generate reports to support a positive school culture.</span></li>
                <li className="flex items-start gap-3"><CheckCircle className="h-5 w-5 text-primary mt-1 flex-shrink-0" /><span><strong>Report Card Generation:</strong> Automatically generate and distribute custom report cards, saving hours of administrative work.</span></li>
              </ul>
              
              <h2 className="text-xl font-semibold mt-8">Call to Action</h2>
              <p>
                Modernize your high school's operations with MetricVision LMS. Contact our team to learn more about our tailored solutions for secondary education.
              </p>
              <div className="mt-6 text-center">
                <Button asChild size="lg">
                  <Link href="/contact">Schedule a Consultation</Link>
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}


export default function HighschoolManagementPage() {
    return (
        <PageLayout>
            <HighschoolManagementPageContent />
        </PageLayout>
    )
}
