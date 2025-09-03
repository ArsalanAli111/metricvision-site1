
'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { GraduationCap, Lightbulb, Zap } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import PageLayout from '@/components/layout/page-layout';


function LearnPageContent() {
    const features = [
        {
            icon: <GraduationCap className="h-8 w-8 text-primary" />,
            title: "Interactive Tutorials",
            description: "Engage with hands-on tutorials that walk you through every feature of our platform."
        },
        {
            icon: <Lightbulb className="h-8 w-8 text-primary" />,
            title: "Expert Insights",
            description: "Gain knowledge from articles and video guides created by our team of data experts."
        },
        {
            icon: <Zap className="h-8 w-8 text-primary" />,
            title: "Quickstart Guides",
            description: "Get up and running in minutes with our focused guides for connecting data and building dashboards."
        }
    ];

  return (
    <div className="bg-muted/40">
      <div className="container mx-auto max-w-screen-lg px-4 py-12 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
                <h1 className="text-4xl font-bold tracking-tight md:text-5xl">
                    Learn MetricVision LMS
                </h1>
                <p className="mt-4 text-lg text-muted-foreground">
                    Acquire key knowledge of our platform features and modules to get the most out of your data.
                </p>
                <Button asChild size="lg" className="mt-6">
                    <Link href="/resources/blog">Browse Articles</Link>
                </Button>
            </div>
             <Image 
                src="https://picsum.photos/seed/learn/600/400"
                alt="Learning illustration"
                width={600}
                height={400}
                className="rounded-xl shadow-lg"
                data-ai-hint="learning online"
             />
        </div>

        <div className="py-12 md:py-24">
             <div className="text-center">
                <h2 className="text-3xl font-bold md:text-4xl">Your Path to Mastery</h2>
                <p className="mt-4 text-lg text-muted-foreground">We provide the tools you need to succeed.</p>
            </div>
            <div className="mt-12 grid gap-8 md:grid-cols-3">
                {features.map((feature, index) => (
                    <Card key={index} className="text-center shadow-lg transition-all hover:scale-105 hover:shadow-xl">
                        <CardHeader className="items-center">
                            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 mb-4">
                                {feature.icon}
                            </div>
                            <CardTitle>{feature.title}</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="text-muted-foreground">{feature.description}</p>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </div>
      </div>
    </div>
  );
}


export default function LearnPage() {
    return (
        <PageLayout>
            <LearnPageContent />
        </PageLayout>
    )
}
