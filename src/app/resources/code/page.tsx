
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Github } from 'lucide-react';
import PageLayout from '@/components/layout/page-layout';


function CodePageContent() {
  return (
    <div className="bg-muted/40">
      <div className="container mx-auto max-w-screen-lg px-4 py-12 md:py-20">
        <Card className="rounded-2xl shadow-lg">
          <CardHeader className="p-8 text-center">
            <h1 className="text-4xl font-bold tracking-tight md:text-5xl">Code & Repositories</h1>
            <p className="mt-4 text-lg text-muted-foreground">
              Explore our open-source projects and contributions.
            </p>
          </CardHeader>
          <CardContent className="p-8">
            <div className="prose max-w-none dark:prose-invert">
              <h2 className="text-2xl font-semibold">Our Commitment to Open Source</h2>
              <p>
                At MetricVision LMS, we believe in the power of collaboration and transparency. We actively contribute to the open-source community by releasing tools, libraries, and connectors that help developers work with data more effectively.
              </p>
              
              <h2 className="text-2xl font-semibold mt-8">Featured Repositories</h2>
              <ul>
                <li><strong>Python Data Connector SDK:</strong> A software development kit for building custom data connectors for the MetricVision LMS platform.</li>
                <li><strong>Dashboard Component Library:</strong> A set of React components for embedding beautiful, interactive charts into your own applications.</li>
              </ul>
              
              <h2 className="text-2xl font-semibold mt-8">Call to Action</h2>
              <p>
                Visit our GitHub organization to explore all our projects, contribute to our work, and see what we're building next.
              </p>
              <div className="mt-6 text-center">
                <Button asChild size="lg">
                  <Link href="#" target="_blank" rel="noopener noreferrer">
                    <Github className="mr-2 h-5 w-5" /> Visit our GitHub
                  </Link>
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}


export default function CodePage() {
    return (
        <PageLayout>
            <CodePageContent />
        </PageLayout>
    )
}
