'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';

export default function BlogPage() {
    const blogPosts = [
        { id: 1, title: "The Fastest Way to Learn a New Language", category: "Learning Tips", image: "https://picsum.photos/seed/blog1/600/400", imageHint: "person studying", author: "Jane Doe", date: "Oct 26, 2024" },
        { id: 2, title: "How VR is Changing Language Education", category: "Technology", image: "https://picsum.photos/seed/blog2/600/400", imageHint: "virtual reality", author: "John Smith", date: "Oct 24, 2024" },
        { id: 3, title: "A Deep Dive into Spanish Subjunctive", category: "Grammar", image: "https://picsum.photos/seed/blog3/600/400", imageHint: "spain architecture", author: "Maria Garcia", date: "Oct 22, 2024" },
        { id: 4, title: "Top 5 Italian Phrases for Your Next Trip", category: "Travel", image: "https://picsum.photos/seed/blog4/600/400", imageHint: "italy coast", author: "Giulia Rossi", date: "Oct 20, 2024" },
    ];

  return (
    <div className="bg-muted/40">
      <div className="container mx-auto max-w-screen-lg px-4 py-12 md:py-20">
        <div className="text-center">
            <h1 className="text-4xl font-bold tracking-tight md:text-5xl">
                Our Blog
            </h1>
            <p className="mt-4 text-lg text-muted-foreground">
                Obtain feature articles in a conversational style with visuals.
            </p>
        </div>

        <div className="mt-12 grid gap-8 md:grid-cols-2">
             {blogPosts.map((post) => (
                <Card key={post.id} className="flex flex-col overflow-hidden shadow-lg transition-all hover:scale-105 hover:shadow-xl">
                    <CardHeader className="p-0">
                        <Image src={post.image} alt={post.title} width={600} height={400} className="w-full h-48 object-cover" data-ai-hint={post.imageHint} />
                    </CardHeader>
                    <CardContent className="p-6 flex-1 flex flex-col">
                        <Badge variant="outline" className="w-fit mb-2">{post.category}</Badge>
                        <CardTitle className="text-xl mb-2">{post.title}</CardTitle>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground mb-4">
                            <Avatar className="h-6 w-6"><AvatarImage src={`https://i.pravatar.cc/150?u=${post.author}`} /><AvatarFallback>{post.author.charAt(0)}</AvatarFallback></Avatar>
                            <span>{post.author}</span>
                            <span>&middot;</span>
                            <span>{post.date}</span>
                        </div>
                    </CardContent>
                    <CardFooter className="p-6 pt-0">
                         <Button asChild variant="link" className="p-0 h-auto">
                            <Link href="#">Read More <ArrowRight className="ml-2 h-4 w-4" /></Link>
                        </Button>
                    </CardFooter>
                </Card>
            ))}
        </div>
      </div>
    </div>
  );
}
