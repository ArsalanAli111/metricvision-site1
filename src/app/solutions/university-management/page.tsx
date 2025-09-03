
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { CheckCircle } from 'lucide-react';
import Image from 'next/image';
import PageLayout from '@/components/layout/page-layout';


function UniversityManagementPageContent() {
  return (
    <div className="bg-muted/40">
      <div className="container mx-auto max-w-screen-lg px-4 py-12 md:py-20">
        <Card className="rounded-2xl shadow-lg">
          <CardHeader className="p-8 text-center">
            <h1 className="text-4xl font-bold tracking-tight md:text-5xl">University Management</h1>
            <p className="mt-4 text-lg text-muted-foreground">
              A comprehensive solution for higher education institutions.
            </p>
          </CardHeader>
          <Image src="https://picsum.photos/seed/university/1200/400" alt="University Campus" width={1200} height={400} className="w-full h-64 object-cover" data-ai-hint="university campus" />
          <CardContent className="p-8">
            <div className="prose max-w-none dark:prose-invert">
              <h2 className="text-2xl font-semibold">Introduction</h2>
              <p>
                MetricVision LMS provides a powerful, all-in-one management system designed to meet the complex needs of modern universities. From admissions and student information to faculty management and alumni relations, our platform streamlines operations, enhances collaboration, and provides data-driven insights to support academic excellence.
              </p>
              
              <h2 className="text-2xl font-semibold mt-8">Key Features</h2>
              <ul className="not-prose space-y-3">
                <li className="flex items-start gap-3"><CheckCircle className="h-5 w-5 text-primary mt-1 flex-shrink-0" /><span><strong>Unified Student Information System (SIS):</strong> Manage the entire student lifecycle, from application to graduation and beyond.</span></li>
                <li className="flex items-start gap-3"><CheckCircle className="h-5 w-5 text-primary mt-1 flex-shrink-0" /><span><strong>Advanced Course Scheduling & Registration:</strong> Simplify complex scheduling with tools for managing prerequisites, class conflicts, and waitlists.</span></li>
                <li className="flex items-start gap-3"><CheckCircle className="h-5 w-5 text-primary mt-1 flex-shrink-0" /><span><strong>Faculty & Staff Management:</strong> Track workloads, publications, and performance with dedicated portals for academic staff.</span></li>
                <li className="flex items-start gap-3"><CheckCircle className="h-5 w-5 text-primary mt-1 flex-shrink-0" /><span><strong>Financial Aid & Billing:</strong> Automate tuition calculation, financial aid distribution, and student billing with integrated payment gateways.</span></li>
              </ul>
              
              <h2 className="text-xl font-semibold mt-8">Call to Action</h2>
              <p>
                Empower your university with a next-generation management system. Contact us today for a personalized demo and discover how MetricVision LMS can transform your institution.
              </p>
              <div className="mt-6 text-center">
                <Button asChild size="lg">
                  <Link href="/contact">Request a Demo</Link>
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}


export default function UniversityManagementPage() {
    return (
        <PageLayout>
            <UniversityManagementPageContent />
        </PageLayout>
    )
}
