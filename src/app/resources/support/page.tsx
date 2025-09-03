
'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { LifeBuoy, BookOpen, MessageSquare, Search } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import PageLayout from '@/components/layout/page-layout';


function SupportPageContent() {
    const supportOptions = [
        {
            icon: <BookOpen className="h-8 w-8 text-primary" />,
            title: "Knowledge Base",
            description: "Find answers to common questions and read detailed guides.",
            link: "#"
        },
        {
            icon: <MessageSquare className="h-8 w-8 text-primary" />,
            title: "Community Forums",
            description: "Ask questions and get help from our active community.",
            link: "/resources/forum"
        },
        {
            icon: <LifeBuoy className="h-8 w-8 text-primary" />,
            title: "Contact Support",
            description: "Can't find what you need? Contact our support team directly.",
            link: "/contact"
        }
    ];

  return (
    <div className="bg-muted/40">
      <div className="container mx-auto max-w-screen-lg px-4 py-12 md:py-20">
        <div className="text-center">
            <h1 className="text-4xl font-bold tracking-tight md:text-5xl">
                Support Center
            </h1>
            <p className="mt-4 text-lg text-muted-foreground">
                Support and resources for product/service inquiries. We're here to help!
            </p>
        </div>

        <div className="my-12">
            <div className="relative mx-auto max-w-xl">
                <Input placeholder="Search for help..." className="h-12 pl-12 rounded-full" />
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-6 w-6 text-muted-foreground" />
            </div>
        </div>
        
        <div className="grid gap-8 md:grid-cols-3">
            {supportOptions.map((option) => (
                <Card key={option.title} className="text-center shadow-lg transition-all hover:scale-105 hover:shadow-xl p-4">
                    <CardHeader className="items-center">
                         <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 mb-4">
                            {option.icon}
                        </div>
                        <CardTitle>{option.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-muted-foreground min-h-[40px]">{option.description}</p>
                    </CardContent>
                    <CardFooter>
                         <Button asChild className="w-full">
                            <Link href={option.link}>Go to {option.title}</Link>
                        </Button>
                    </CardFooter>
                </Card>
            ))}
        </div>
      </div>
    </div>
  );
}


export default function SupportPage() {
    return (
        <PageLayout>
            <SupportPageContent />
        </PageLayout>
    )
}
