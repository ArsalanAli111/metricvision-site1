'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { MessageSquare, Rss, Search } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

export default function ForumPage() {
    const forumCategories = [
        { title: 'General Discussion', description: 'Talk about anything and everything related to language learning.' },
        { title: 'Technical Support', description: 'Get help with platform issues or bugs.' },
        { title: 'Language Practice', description: 'Find a partner to practice your speaking skills.' },
        { title: 'Feature Requests', description: 'Suggest new features or improvements for the platform.' },
    ];

  return (
    <div className="bg-muted/40">
      <div className="container mx-auto max-w-screen-lg px-4 py-12 md:py-20">
        <div className="text-center">
            <h1 className="text-4xl font-bold tracking-tight md:text-5xl">
                Community Forum
            </h1>
            <p className="mt-4 text-lg text-muted-foreground">
                Facilitate community building for users with shared interests. Ask questions, share knowledge, and connect.
            </p>
        </div>

        <div className="my-12">
            <div className="relative mx-auto max-w-xl">
                <Input placeholder="Search the forums..." className="h-12 pl-12 rounded-full" />
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-6 w-6 text-muted-foreground" />
            </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {forumCategories.map((category) => (
                <Card key={category.title} className="shadow-lg transition-all hover:shadow-xl">
                    <CardHeader>
                        <div className="flex items-center gap-4">
                            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                                <MessageSquare className="h-6 w-6 text-primary" />
                            </div>
                            <div>
                                <CardTitle>{category.title}</CardTitle>
                                <CardDescription>{category.description}</CardDescription>
                            </div>
                        </div>
                    </CardHeader>
                    <CardContent>
                        <Button asChild variant="secondary" className="w-full">
                            <Link href="#">Enter Forum</Link>
                        </Button>
                    </CardContent>
                </Card>
            ))}
        </div>
      </div>
    </div>
  );
}
