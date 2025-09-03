
'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowRight, Check, CheckCircle, BarChart, Users, Star, BrainCircuit } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

export default function LandingPage() {
  const features = [
    {
      icon: <BarChart className="h-10 w-10 text-primary" />,
      title: 'Data Visualization',
      description: 'Interactive line and bar charts for visualizing data trends over time, helping you make informed decisions.',
    },
    {
      icon: <Users className="h-10 w-10 text-primary" />,
      title: 'KPI Tracking',
      description: 'Set and track key performance indicators relevant to your business, keeping your goals in sight.',
    },
    {
      icon: <BrainCircuit className="h-10 w-10 text-primary" />,
      title: 'AI-Powered Insights',
      description: 'Receive AI-driven insights based on data trends, such as forecasting future performance and highlighting anomalies.',
    },
  ];

  const testimonials = [
    {
      name: 'Johnathan Doe',
      title: 'CEO, Tech Innovators',
      quote: 'MetricVision has revolutionized how we track our KPIs. The AI insights are a game-changer, giving us a competitive edge we didn\'t know we were missing.',
      avatar: 'https://i.pravatar.cc/150?u=johnathan'
    },
    {
      name: 'Mark Smith',
      title: 'Head of Analytics, Data Corp',
      quote: 'The dashboard customization is fantastic. Each team can build a view that\'s perfectly tailored to their needs. Our productivity has skyrocketed.',
      avatar: 'https://i.pravatar.cc/150?u=mark'
    }
  ];

  return (
    <div className="flex-1 bg-background">
      <main className="container mx-auto px-4 py-12 md:py-20">
        {/* Hero Section */}
        <section id="home" className="grid items-center gap-8 md:grid-cols-2 lg:gap-16">
          <div className="space-y-6 text-center md:text-left">
            <h1 className="text-4xl font-extrabold tracking-tight md:text-5xl lg:text-6xl">
              Visualize Your Success with <span className="text-primary">MetricVision</span>
            </h1>
            <p className="text-lg text-muted-foreground md:text-xl">
              Turn your data into actionable insights. Our intelligent dashboard helps you track KPIs, visualize trends, and make smarter decisions, faster.
            </p>
            <div className="flex flex-col gap-4 sm:flex-row sm:justify-center md:justify-start">
              <Button asChild size="lg" className="rounded-full">
                <Link href="/signup">Get Started <ArrowRight className="ml-2 h-5 w-5" /></Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="rounded-full">
                <Link href="#features">Learn More</Link>
              </Button>
            </div>
          </div>
          <div>
            <Image
              src="https://picsum.photos/seed/dashboard/1200/900"
              alt="MetricVision Dashboard Screenshot"
              width={1200}
              height={900}
              className="rounded-2xl shadow-2xl"
              data-ai-hint="dashboard data"
            />
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="py-20 md:py-28">
          <div className="text-center">
            <h2 className="text-3xl font-bold md:text-4xl">Everything You Need to Succeed</h2>
            <p className="mt-4 text-lg text-muted-foreground">Powerful features to help you monitor and grow your business.</p>
          </div>
          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {features.map((feature, index) => (
              <Card key={index} className="flex flex-col items-center p-6 text-center shadow-lg transition-all hover:scale-105 hover:shadow-xl">
                <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                  {feature.icon}
                </div>
                <CardTitle className="mb-2 text-xl">{feature.title}</CardTitle>
                <CardDescription>{feature.description}</CardDescription>
              </Card>
            ))}
          </div>
        </section>

        {/* Screenshot Section */}
        <section id="screenshots" className="py-20 text-center md:py-28">
          <h2 className="text-3xl font-bold md:text-4xl">See MetricVision in Action</h2>
          <p className="mt-4 text-lg text-muted-foreground">
            A glimpse into our clean, intuitive, and powerful interface.
          </p>
          <div className="relative mt-12">
            <div className="pointer-events-none absolute inset-0 rounded-2xl border-4 border-primary/20"></div>
            <div className="rounded-2xl border-8 border-background shadow-2xl">
              <Image
                src="https://picsum.photos/seed/interface/1600/900"
                alt="App Interface"
                width={1600}
                height={900}
                className="rounded-lg"
                data-ai-hint="app interface"
              />
            </div>
          </div>
        </section>
        
        {/* Pricing Section */}
        <section id="pricing" className="py-20 md:py-28">
          <div className="text-center">
            <h2 className="text-3xl font-bold md:text-4xl">Simple, Transparent Pricing</h2>
            <p className="mt-4 text-lg text-muted-foreground">Choose the plan that's right for you.</p>
          </div>
          <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            <Card className="flex flex-col rounded-2xl shadow-lg">
                <CardHeader className="text-center">
                    <CardTitle className="text-2xl">Starter</CardTitle>
                    <CardDescription>For individuals and small teams just getting started.</CardDescription>
                </CardHeader>
                <CardContent className="flex flex-1 flex-col space-y-6">
                    <p className="text-center"><span className="text-4xl font-bold">$29</span> / month</p>
                    <ul className="space-y-3 text-muted-foreground">
                        <li className="flex items-center"><CheckCircle className="mr-2 h-5 w-5 text-green-500" /> 1 Dashboard</li>
                        <li className="flex items-center"><CheckCircle className="mr-2 h-5 w-5 text-green-500" /> Up to 5 users</li>
                        <li className="flex items-center"><CheckCircle className="mr-2 h-5 w-5 text-green-500" /> Basic AI Insights</li>
                        <li className="flex items-center"><CheckCircle className="mr-2 h-5 w-5 text-green-500" /> Email Support</li>
                    </ul>
                </CardContent>
                <CardFooter>
                    <Button className="w-full" variant="outline">Choose Plan</Button>
                </CardFooter>
            </Card>
             <Card className="flex flex-col rounded-2xl shadow-2xl border-2 border-primary">
                <CardHeader className="text-center">
                    <CardTitle className="text-2xl">Pro</CardTitle>
                    <CardDescription>For growing businesses that need more power and customization.</CardDescription>
                </CardHeader>
                <CardContent className="flex flex-1 flex-col space-y-6">
                    <p className="text-center"><span className="text-4xl font-bold">$99</span> / month</p>
                    <ul className="space-y-3 text-muted-foreground">
                        <li className="flex items-center"><CheckCircle className="mr-2 h-5 w-5 text-green-500" /> Unlimited Dashboards</li>
                        <li className="flex items-center"><CheckCircle className="mr-2 h-5 w-5 text-green-500" /> Up to 50 users</li>
                        <li className="flex items-center"><CheckCircle className="mr-2 h-5 w-5 text-green-500" /> Advanced AI Insights & Forecasting</li>
                        <li className="flex items-center"><CheckCircle className="mr-2 h-5 w-5 text-green-500" /> Priority Email & Chat Support</li>
                    </ul>
                </CardContent>
                <CardFooter>
                    <Button className="w-full">Choose Plan</Button>
                </CardFooter>
            </Card>
             <Card className="flex flex-col rounded-2xl shadow-lg">
                <CardHeader className="text-center">
                    <CardTitle className="text-2xl">Enterprise</CardTitle>
                    <CardDescription>For large organizations with specific needs.</CardDescription>
                </CardHeader>
                <CardContent className="flex flex-1 flex-col space-y-6">
                    <p className="text-center"><span className="text-4xl font-bold">Custom</span></p>
                     <ul className="space-y-3 text-muted-foreground">
                        <li className="flex items-center"><CheckCircle className="mr-2 h-5 w-5 text-green-500" /> All Pro features</li>
                        <li className="flex items-center"><CheckCircle className="mr-2 h-5 w-5 text-green-500" /> Unlimited Users</li>
                        <li className="flex items-center"><CheckCircle className="mr-2 h-5 w-5 text-green-500" /> On-premise or Private Cloud</li>
                        <li className="flex items-center"><CheckCircle className="mr-2 h-5 w-5 text-green-500" /> Dedicated Account Manager</li>
                    </ul>
                </CardContent>
                <CardFooter>
                    <Button className="w-full" variant="outline">Contact Us</Button>
                </CardFooter>
            </Card>
          </div>
        </section>

        {/* Testimonials Section */}
        <section id="contact" className="py-20 md:py-28">
            <div className="text-center">
                <h2 className="text-3xl font-bold md:text-4xl">Loved by Teams Everywhere</h2>
                <p className="mt-4 text-lg text-muted-foreground">Don't just take our word for it. Here's what our customers are saying.</p>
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

      </main>
    </div>
  );
}
