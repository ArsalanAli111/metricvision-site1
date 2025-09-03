
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { LineChart, Cpu, Users } from 'lucide-react';
import PageLayout from '@/components/layout/page-layout';


function WhatWeDoPageContent() {
  return (
    <div className="bg-muted/40">
      <div className="container mx-auto max-w-screen-lg px-4 py-12 md:py-20">
        <Card className="rounded-2xl shadow-lg">
          <CardHeader className="p-8 text-center">
            <h1 className="text-4xl font-bold tracking-tight md:text-5xl">What We Do</h1>
            <p className="mt-4 text-lg text-muted-foreground">
              We empower educational institutions to make smarter decisions through data.
            </p>
          </CardHeader>
          <CardContent className="p-8">
            <div className="prose max-w-none dark:prose-invert">
              <p>
                At MetricVision LMS, our core mission is to democratize education analytics. We provide an intuitive, powerful, and accessible platform that enables schools and universities of all sizes to transform raw data into clear, actionable insights. We believe that everyone in an organization, from the administration to the front-line faculty, can benefit from being more data-informed.
              </p>
              
              <div className="grid md:grid-cols-3 gap-8 my-12 text-center not-prose">
                <div className="flex flex-col items-center"><div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 mb-4"><LineChart className="h-8 w-8 text-primary" /></div><h3 className="text-xl font-semibold">Data Visualization</h3><p className="text-muted-foreground">We turn complex student and institutional datasets into beautiful, interactive charts and dashboards.</p></div>
                <div className="flex flex-col items-center"><div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 mb-4"><Cpu className="h-8 w-8 text-primary" /></div><h3 className="text-xl font-semibold">AI-Powered Insights</h3><p className="text-muted-foreground">Our AI engine uncovers trends, student risk factors, and forecasts that you might miss.</p></div>
                <div className="flex flex-col items-center"><div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 mb-4"><Users className="h-8 w-8 text-primary" /></div><h3 className="text-xl font-semibold">Team Collaboration</h3><p className="text-muted-foreground">We facilitate data sharing and collaborative decision-making across your institution.</p></div>
              </div>

              <h2 className="text-2xl font-semibold mt-8">Our Approach</h2>
              <p>
                We focus on three key pillars: simplicity, power, and service. Our platform is designed to be easy to use, yet powerful enough to handle sophisticated analytical needs. And our dedicated support and consulting teams are always here to help you succeed on your data journey.
              </p>
              
              <div className="mt-8 text-center">
                <Button asChild size="lg">
                  <Link href="/#features">Explore Our Features</Link>
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}


export default function WhatWeDoPage() {
    return (
        <PageLayout>
            <WhatWeDoPageContent />
        </PageLayout>
    )
}
