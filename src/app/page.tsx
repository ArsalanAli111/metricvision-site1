
'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';
import { ArrowRight, Video, Users, GraduationCap, Star, BookUser, BarChart3, LineChart, Activity, Cpu } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

export default function LandingPage() {
  const features = [
    {
      icon: <LineChart className="h-10 w-10 text-primary" />,
      title: 'Real-Time KPI Tracking',
      description: 'Monitor your key performance indicators with live data streams and customizable dashboards.',
    },
    {
      icon: <Activity className="h-10 w-10 text-primary" />,
      title: 'Interactive Visualizations',
      description: 'Turn complex data into clear, actionable insights with interactive charts and graphs.',
    },
    {
      icon: <Cpu className="h-10 w-10 text-primary" />,
      title: 'AI-Powered Insights',
      description: 'Leverage artificial intelligence to uncover trends, forecast performance, and receive smart alerts.',
    },
  ];

  const testimonials = [
    {
      name: 'Johnathan Doe',
      title: 'Marketing Manager',
      quote: 'MetricVision has completely transformed how we track our marketing campaigns. The real-time dashboards are a game-changer for making quick, data-driven decisions.',
      avatar: 'https://i.pravatar.cc/150?u=johnathan'
    },
    {
      name: 'Jane Smith',
      title: 'COO, TechCorp',
      quote: 'As a COO, having a single source of truth for all our operational KPIs is invaluable. The AI insights help us spot potential issues before they become problems.',
      avatar: 'https://i.pravatar.cc/150?u=jane'
    }
  ];


  return (
    <main className="flex-1 bg-background">
      <div className="container mx-auto max-w-screen-xl px-4">
        {/* Hero Section */}
        <section id="home" className="grid items-center gap-8 py-12 md:py-28 lg:grid-cols-2 lg:gap-16">
          <div className="space-y-6 text-center lg:text-left">
            <h1 className="text-4xl font-extrabold tracking-tight md:text-5xl lg:text-6xl">
              Turn Data into Decisions with <span className="text-primary">MetricVision</span>
            </h1>
            <p className="text-lg text-muted-foreground md:text-xl">
              The AI-powered platform for KPI monitoring and data visualization. Stop guessing, start knowing.
            </p>
            <div className="flex flex-col gap-4 sm:flex-row sm:justify-center lg:justify-start">
              <Button asChild size="lg" className="rounded-full">
                <Link href="/signup">Get Started For Free <ArrowRight className="ml-2 h-5 w-5" /></Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="rounded-full">
                <Link href="#features">Learn More</Link>
              </Button>
            </div>
          </div>
          <div className="flex justify-center">
            <Image
              src="https://picsum.photos/seed/dashboard-hero/800/600"
              alt="Data Dashboard Illustration"
              width={800}
              height={600}
              className="rounded-2xl shadow-2xl"
              data-ai-hint="data dashboard"
            />
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="py-12 md:py-28">
          <div className="text-center">
            <h2 className="text-3xl font-bold md:text-4xl">Everything You Need to Understand Your Data</h2>
            <p className="mt-4 text-lg text-muted-foreground">Powerful features to drive your business forward.</p>
          </div>
          <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {features.map((feature, index) => (
              <Card key={index} className="flex flex-col items-center p-6 text-center shadow-lg transition-all hover:scale-105 hover:shadow-xl">
                <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                  {feature.icon}
                </div>
                <CardTitle className="mb-2 text-xl">{feature.title}</CardTitle>
                <CardDescription className="text-muted-foreground">{feature.description}</CardDescription>
              </Card>
            ))}
          </div>
        </section>
        
        {/* Testimonials Section */}
        <section id="testimonials" className="py-12 md:py-28">
            <div className="text-center">
                <h2 className="text-3xl font-bold md:text-4xl">Trusted by Industry Leaders</h2>
                <p className="mt-4 text-lg text-muted-foreground">Don't just take our word for it. Here's what our clients are saying.</p>
            </div>
            <div className="mt-12 grid gap-8 md:grid-cols-2">
                {testimonials.map((testimonial) => (
                    <Card key={testimonial.name} className="p-6">
                         <CardContent className="p-0">
                            <div className="mb-4 flex items-center gap-4">
                                <Avatar className="h-14 w-14">
                                    <AvatarImage src={testimonial.avatar} alt={testimonial.name} />
                                    <AvatarFallback>{testimonial.name.charAt(0)}</AvatarFallback>
                                </Avatar>
                                <div>
                                    <p className="font-bold">{testimonial.name}</p>
                                    <p className="text-sm text-muted-foreground">{testimonial.title}</p>
                                </div>
                            </div>
                            <blockquote className="border-l-4 border-primary pl-4 italic text-muted-foreground">
                                &quot;{testimonial.quote}&quot;
                            </blockquote>
                         </CardContent>
                    </Card>
                ))}
            </div>
        </section>
      </div>
    </main>
  );
}
