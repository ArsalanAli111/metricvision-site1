
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import PageLayout from '@/components/layout/page-layout';


function TrainingPageContent() {
  return (
    <div className="bg-muted/40">
      <div className="container mx-auto max-w-screen-lg px-4 py-12 md:py-20">
        <Card className="rounded-2xl shadow-lg">
          <CardHeader className="p-8 text-center">
            <h1 className="text-4xl font-bold tracking-tight md:text-5xl">Team Training</h1>
            <p className="mt-4 text-lg text-muted-foreground">
              Empower your team to become data experts with MetricVision LMS.
            </p>
          </CardHeader>
          <CardContent className="p-8">
            <div className="prose max-w-none dark:prose-invert">
              <h2 className="text-2xl font-semibold">Introduction</h2>
              <p>
                Our Training service is designed to equip your faculty and staff with the skills and knowledge they need to get the most out of MetricVision LMS. We offer a range of training programs, from beginner sessions for new users to advanced workshops for data analysts and administrators.
              </p>
              
              <h2 className="text-2xl font-semibold mt-8">Details</h2>
              <p>
                Training can be delivered online or in-person, and is tailored to your team's specific needs and skill levels. Our certified trainers cover everything from dashboard creation and data exploration to advanced AI features and report generation. We focus on practical, hands-on learning to ensure your team can confidently use MetricVision LMS to drive student success.
              </p>
              
              <h2 className="text-xl font-semibold mt-8">Call to Action</h2>
              <p>
                Invest in your team's success. Contact us to learn more about our training packages and schedule a session for your institution.
              </p>
              <div className="mt-6 text-center">
                <Button asChild size="lg">
                  <Link href="/contact">View Training Programs</Link>
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}


export default function TrainingPage() {
    return (
        <PageLayout>
            <TrainingPageContent />
        </PageLayout>
    )
}
