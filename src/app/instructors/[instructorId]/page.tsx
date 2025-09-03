
'use client';

import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Pagination, PaginationContent, PaginationItem, PaginationLink, PaginationNext, PaginationPrevious } from '@/components/ui/pagination';
import { Mail, Linkedin, Twitter, Phone } from 'lucide-react';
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
        email: 'maria.garcia@example.com',
        phone: '+1 (123) 456-7890',
        social: {
            linkedin: '#',
            twitter: '#'
        },
        courses: Array.from({ length: 8 }, (_, i) => ({ 
            id: i + 1, 
            title: `Spanish Course ${i + 1}`, 
            description: "Master advanced conversational skills.", 
            price: "$49", 
            image: `https://picsum.photos/seed/course${i+1}/600/400`, 
            imageHint: "spain architecture" 
        }))
    },
    // ... other instructors ...
    { 
        id: 'jean-dupont', 
        name: 'Jean Dupont', 
        specialty: 'Conversational French Pro', 
        avatar: 'https://picsum.photos/id/1005/200/200',
        bio: 'A native of Paris, Jean brings authentic conversational French to his lessons. He focuses on practical, real-world language that you can use on your travels or in business.',
        email: 'jean.dupont@example.com',
        phone: '+1 (123) 456-7891',
        social: {
            linkedin: '#',
            twitter: '#'
        },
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
        email: 'klaus.mueller@example.com',
        phone: '+1 (123) 456-7892',
        social: {
            linkedin: '#',
            twitter: '#'
        },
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
        email: 'yuki.tanaka@example.com',
        phone: '+1 (123) 456-7893',
        social: {
            linkedin: '#',
            twitter: '#'
        },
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
        email: 'giulia.rossi@example.com',
        phone: '+1 (123) 456-7894',
        social: {
            linkedin: '#',
            twitter: '#'
        },
        courses: [
            { id: 5, title: "Italian for Travelers", description: "Learn essential phrases for your trip to Italy.", price: "$25", image: "https://picsum.photos/seed/course5/600/400", imageHint: "italy coast" },
        ]
    },
];

const ITEMS_PER_PAGE = 6;

export default function InstructorProfilePage({ params }: { params: { instructorId: string } }) {
    const p = React.use(params);
    const { instructorId } = p;
    const [currentPage, setCurrentPage] = React.useState(1);

    const instructor = instructorsData.find(inst => inst.id === instructorId);

    if (!instructor) {
        notFound();
    }

    const totalPages = Math.ceil(instructor.courses.length / ITEMS_PER_PAGE);
    const paginatedCourses = instructor.courses.slice(
      (currentPage - 1) * ITEMS_PER_PAGE,
      currentPage * ITEMS_PER_PAGE
    );

    return (
        <main className="flex-1 bg-muted/40">
            <div className="container mx-auto max-w-screen-lg px-4 py-16 md:py-24">
                {/* Instructor Profile Header */}
                <Card className="mb-16 overflow-hidden rounded-2xl shadow-lg">
                    <CardContent className="p-8">
                        <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-3">
                            {/* Left Column: Photo and Contact */}
                            <div className="flex flex-col items-center text-center md:items-start md:text-left">
                                <Avatar className="h-40 w-40 border-4 border-background shadow-lg">
                                    <AvatarImage src={instructor.avatar} alt={instructor.name} />
                                    <AvatarFallback>{instructor.name.charAt(0)}</AvatarFallback>
                                </Avatar>
                                <div className="mt-6 w-full space-y-3">
                                    <h3 className="text-lg font-semibold border-b pb-2">Contact Info</h3>
                                    <a href={`mailto:${instructor.email}`} className="flex items-center justify-center gap-3 text-sm text-muted-foreground hover:text-primary md:justify-start">
                                        <Mail className="h-4 w-4" /> <span>{instructor.email}</span>
                                    </a>
                                     <a href={`tel:${instructor.phone}`} className="flex items-center justify-center gap-3 text-sm text-muted-foreground hover:text-primary md:justify-start">
                                        <Phone className="h-4 w-4" /> <span>{instructor.phone}</span>
                                    </a>
                                    <div className="flex justify-center md:justify-start pt-2 gap-4">
                                        <Link href={instructor.social.linkedin} className="text-muted-foreground hover:text-primary"><Linkedin className="h-5 w-5" /></Link>
                                        <Link href={instructor.social.twitter} className="text-muted-foreground hover:text-primary"><Twitter className="h-5 w-5" /></Link>
                                    </div>
                                </div>
                            </div>
                            
                            {/* Right Column: Bio */}
                            <div className="md:col-span-2 text-center md:text-left">
                                <h1 className="text-4xl font-bold tracking-tight">{instructor.name}</h1>
                                <p className="mt-2 text-xl font-medium text-primary">{instructor.specialty}</p>
                                <p className="mt-6 text-muted-foreground">{instructor.bio}</p>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                {/* Courses by Instructor Section */}
                <div>
                    <h2 className="text-center text-3xl font-bold mb-12">Courses by {instructor.name}</h2>
                    <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                        {paginatedCourses.map((course) => (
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
                     {totalPages > 1 && (
                        <div className="mt-12 flex justify-center">
                            <Pagination>
                                <PaginationContent>
                                <PaginationItem>
                                    <PaginationPrevious
                                    href="#"
                                    onClick={(e) => {
                                        e.preventDefault();
                                        setCurrentPage((prev) => Math.max(prev - 1, 1));
                                    }}
                                    aria-disabled={currentPage === 1}
                                    />
                                </PaginationItem>
                                {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
                                    <PaginationItem key={page}>
                                        <PaginationLink 
                                        href="#"
                                        isActive={currentPage === page}
                                        onClick={(e) => {
                                            e.preventDefault();
                                            setCurrentPage(page)
                                        }}
                                        >
                                        {page}
                                        </PaginationLink>
                                    </PaginationItem>
                                ))}
                                <PaginationItem>
                                    <PaginationNext
                                    href="#"
                                    onClick={(e) => {
                                        e.preventDefault();
                                        setCurrentPage((prev) => Math.min(prev + 1, totalPages));
                                    }}
                                    aria-disabled={currentPage === totalPages}
                                    />
                                </PaginationItem>
                                </PaginationContent>
                            </Pagination>
                        </div>
                    )}
                </div>
            </div>
        </main>
    );
}
