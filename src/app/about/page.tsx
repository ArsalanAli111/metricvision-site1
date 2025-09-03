
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import Image from 'next/image';
import PageLayout from '@/components/layout/page-layout';

function AboutUsPageContent() {
  return (
    <div className="bg-muted/40">
      <div className="container mx-auto max-w-screen-lg px-4 py-12 md:py-20">
        <Card className="rounded-2xl shadow-lg">
          <CardHeader className="p-8 text-center">
            <h1 className="text-4xl font-bold tracking-tight md:text-5xl">About MetricVision LMS</h1>
            <p className="mt-4 text-lg text-muted-foreground">
              Our mission is to empower educational institutions with actionable insights through data.
            </p>
          </CardHeader>
          <CardContent className="p-8">
            <div className="prose prose-lg max-w-none dark:prose-invert">
              <p>
                Welcome to MetricVision LMS, where data transforms into decisions. Founded in 2024, our platform was born from a simple yet powerful idea: that every educational institution, regardless of size, should have the tools to harness the power of their data.
              </p>
              <p>
                We believe that data is more than just numbers; it’s the story of your institution. It’s about understanding student trends, forecasting success, and making informed choices that drive growth and improve learning outcomes. That’s why we’ve built a platform that combines cutting-edge AI technology with an intuitive, user-friendly interface.
              </p>
              
              <div className="my-8 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                <div>
                    <h2 className="text-2xl font-semibold">Our Vision</h2>
                    <p>
                        Our vision is to create a world where data-driven decision-making is accessible to all educators and administrators. We empower our clients with clear, concise, and powerful data visualization tools, backed by intelligent AI insights.
                    </p>
                </div>
                <Image src="https://picsum.photos/seed/team/600/400" alt="Our Team" width={600} height={400} className="rounded-xl shadow-md" data-ai-hint="diverse team working" />
              </div>
              
              <h2 className="text-2xl font-semibold">Why Choose Us?</h2>
              <ul>
                <li><strong>Powerful KPI Tracking:</strong> Monitor your most important educational metrics in real-time.</li>
                <li><strong>Interactive Visualizations:</strong> Understand complex data with beautiful and interactive charts.</li>
                <li><strong>AI-Powered Insights:</strong> Go beyond the data with predictive analytics and actionable recommendations.</li>
                <li><strong>Customizable Dashboards:</strong> Build the perfect dashboard to fit your unique institution's needs.</li>
              </ul>
              <p>
                Thank you for being part of our journey. Let&apos;s build a smarter future for education together.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}


export default function AboutUsPage() {
    return (
        <PageLayout>
            <AboutUsPageContent />
        </PageLayout>
    )
}
