
'use client';

import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import * as React from 'react';

// --- Mock Data ---
// In a real application, this would be fetched from a database.
const instructorsData = [
    { 
        id: 'maria-garcia', 
        name: 'Maria Garcia', 
        specialty: 'Spanish Grammar Expert', 
        avatar: 'https://picsum.photos/id/1027/200/200',
        bio: 'Maria is a certified Spanish language instructor with over 10 years of experience. She specializes in making complex grammar concepts easy to understand and helps students build a strong foundation for fluency.',
        courses: [
            { id: 1, title: "Spanish B2: Fluency Practice", description: "Master advanced conversational skills.", price: "$49", image: "https://picsum.photos/seed/course1/600/400", imageHint: "spain architecture" },
            { id: 6, title: "Intro to Spanish Culture", description: "Explore the rich culture of Spain.", price: "$29", image: "https://picsum.photos/seed/course6/600/400", imageHint: "flamenco dancer" },
        ]
    },
    { 
        id: 'jean-dupont', 
        name: 'Jean Dupont', 
        specialty: 'Conversational French Pro', 
        avatar: 'https://picsum.photos/id/1005/200/200',
        bio: 'A native of Paris, Jean brings authentic conversational French to his lessons. He focuses on practical, real-world language that you can use on your travels or in business.',
        courses: [
             { id: 2, title: "French A1: The Complete Beginner's Guide", description: "Start your journey with French basics.", price: "$29", image: "https://picsum.photos/seed/course2/600/400", imageHint: "paris street" },
             { id: 8, title: "French for Travelers", description: "Learn essential phrases for your trip to France.", price: "$25", image: "https://picsum.photos/seed/course8/600/400", imageHint: "french cafe" },
        ]
    },
    { 
        id: 'klaus-mueller', 
        name: 'Klaus Mueller', 
        specialty: 'German for Business', 
        avatar: 'https://picsum.photos/id/1011/200/200',
        bio: 'Klaus is a business communication expert with a knack for teaching professional German. His courses are ideal for anyone looking to advance their career with new language skills.',
         courses: [
             { id: 3, title: "German for Business Professionals", description: "Learn professional German communication.", price: "$59", image: "https://picsum.photos/seed/course3/600/400", imageHint: "business meeting" },
        ]
    },
    { 
        id: 'yuki-tanaka', 
        name: 'Yuki Tanaka', 
        specialty: 'Japanese (JLPT N5)', 
        avatar: 'https://picsum.photos/id/1035/200/200',
        bio: 'Yuki makes learning Japanese fun and accessible. She specializes in preparing students for the JLPT N5 exam, covering all the essentials of grammar, vocabulary, and kanji.',
        courses: [
            { id: 4, title: "Japanese N5: Introduction to Kanji", description: "A beginner-friendly introduction to Kanji.", price: "$39", image: "https://picsum.photos/seed/course4/600/400", imageHint: "japan temple" },
        ]
    },
    { 
        id: 'giulia-rossi', 
        name: 'Giulia Rossi', 
        specialty: 'Italian Culture Expert', 
        avatar: 'https://picsum.photos/id/1025/200/200',
        bio: 'Giulia brings the beauty of Italian culture into her lessons. From art history to modern cinema, she provides a rich context that makes learning Italian an unforgettable experience.',
        courses: [
            { id: 5, title: "Italian for Travelers", description: "Learn essential phrases for your trip to Italy.", price: "$25", image: "https://picsum.photos/seed/course5/600/400", imageHint: "italy coast" },
        ]
    },
];

export default function InstructorProfilePage({ params }: { params: { instructorId: string } }) {
    const { instructorId } = React.use(params);
    const instructor = instructorsData.find(inst => inst.id === instructorId);

    if (!instructor) {
        notFound();
    }

    return (
        <main className="flex-1 bg-muted/40">
            <div className="container mx-auto max-w-screen-lg px-4 py-12 md:py-20">
                {/* Instructor Profile Header */}
                <Card className="mb-12 overflow-hidden rounded-2xl shadow-lg">
                    <CardContent className="p-0">
                        <div className="grid grid-cols-1 items-center md:grid-cols-3">
                            <div className="relative h-64 md:h-full">
                                <Image 
                                    src={instructor.avatar} 
                                    alt={instructor.name} 
                                    fill
                                    className="object-cover"
                                    data-ai-hint="person portrait"
                                />
                            </div>
                            <div className="p-8 md:col-span-2">
                                <h1 className="text-4xl font-bold tracking-tight">{instructor.name}</h1>
                                <p className="mt-2 text-xl font-medium text-primary">{instructor.specialty}</p>
                                <p className="mt-4 text-muted-foreground">{instructor.bio}</p>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                {/* Courses by Instructor Section */}
                <div>
                    <h2 className="text-3xl font-bold">Courses by {instructor.name}</h2>
                    <div className="mt-8 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                        {instructor.courses.map((course) => (
                            <Card key={course.id} className="flex flex-col overflow-hidden rounded-2xl shadow-lg transition-all hover:scale-105 hover:shadow-xl">
                                <CardHeader className="relative h-48 w-full p-0">
                                    <Image
                                        src={course.image}
                                        alt={course.title}
                                        fill
                                        className="object-cover"
                                        data-ai-hint={course.imageHint}
                                    />
                                </CardHeader>
                                <CardContent className="flex flex-1 flex-col p-6">
                                    <CardTitle className="mb-2 text-xl">{course.title}</CardTitle>
                                    <p className="flex-1 text-sm text-muted-foreground">{course.description}</p>
                                    <p className="mt-4 text-2xl font-bold">{course.price}</p>
                                </CardContent>
                                <CardFooter className="p-6 pt-0">
                                    <Button asChild className="w-full">
                                        <Link href={`/student/courses/${course.id}`}>Enroll Now</Link>
                                    </Button>
                                </CardFooter>
                            </Card>
                        ))}
                    </div>
                </div>
            </div>
        </main>
    );
}
