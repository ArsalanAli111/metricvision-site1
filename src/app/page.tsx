
'use client';

import * as React from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';
import { ArrowRight, Video, Users, GraduationCap, Star, BookUser, BarChart3 } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import Autoplay from "embla-carousel-autoplay"
import PageLayout from '@/components/layout/page-layout';


function LandingPageContent() {
  const features = [
    {
      icon: <Video className="h-10 w-10 text-primary" />,
      title: 'Interactive Lessons',
      description: 'Engage with high-quality video lessons, interactive quizzes, and real-world conversation scenarios.',
    },
    {
      icon: <Users className="h-10 w-10 text-primary" />,
      title: 'Expert Instructors',
      description: 'Learn from a diverse group of certified language instructors with real-world teaching experience.',
    },
    {
      icon: <GraduationCap className="h-10 w-10 text-primary" />,
      title: 'Personalized Paths',
      description: 'Our AI adapts to your learning style, creating a custom curriculum to help you achieve fluency faster.',
    },
  ];

  const courses = [
      { id: 1, title: 'Spanish B2: Fluency Practice', description: 'Master advanced conversational skills.', price: '$49', image: 'https://picsum.photos/seed/course1/600/400', imageHint: 'spain architecture' },
      { id: 2, title: "French A1: The Complete Beginner's Guide", description: "Start your journey with French basics.", price: '$29', image: 'https://picsum.photos/seed/course2/600/400', imageHint: 'paris street' },
      { id: 3, title: 'German for Business Professionals', description: 'Learn professional German communication.', price: '$59', image: 'https://picsum.photos/seed/course3/600/400', imageHint: 'business meeting' },
      { id: 4, title: 'Japanese N5: Introduction to Kanji', description: 'A beginner-friendly introduction to Kanji.', price: '$39', image: 'https://picsum.photos/seed/course4/600/400', imageHint: 'japan temple' },
      { id: 5, title: 'Italian for Travelers', description: 'Learn essential phrases for your trip to Italy.', price: '$25', image: 'https://picsum.photos/seed/course5/600/400', imageHint: 'italy coast' },
      { id: 6, title: 'Conversational English: Advanced Topics', description: 'Discuss complex topics with confidence.', price: '$49', image: 'https://picsum.photos/seed/course6/600/400', imageHint: 'library books' },
      { id: 7, title: 'Mandarin Chinese: HSK 1', description: 'Begin your journey into Mandarin.', price: '$35', image: 'https://picsum.photos/seed/course7/600/400', imageHint: 'china pagoda' },
      { id: 8, title: 'Portuguese for Beginners', description: 'A comprehensive guide to European Portuguese.', price: '$29', image: 'https://picsum.photos/seed/course8/600/400', imageHint: 'portugal street' },
  ];

  const instructors = [
      { id: 'maria-garcia', name: 'Maria Garcia', specialty: 'Spanish Grammar Expert', avatar: 'https://i.pravatar.cc/150?u=a042581f4e29026704d', bgImage: 'https://picsum.photos/seed/portrait1/400/500', imageHint: 'woman smiling' },
      { id: 'jean-dupont', name: 'Jean Dupont', specialty: 'Conversational French Pro', avatar: 'https://i.pravatar.cc/150?u=a042581f4e29026704e', bgImage: 'https://picsum.photos/seed/portrait2/400/500', imageHint: 'man professional' },
      { id: 'klaus-mueller', name: 'Klaus Mueller', specialty: 'German for Business', avatar: 'https://i.pravatar.cc/150?u=a042581f4e29026704f', bgImage: 'https://picsum.photos/seed/portrait3/400/500', imageHint: 'man portrait' },
      { id: 'yuki-tanaka', name: 'Yuki Tanaka', specialty: 'Japanese (JLPT N5)', avatar: 'https://i.pravatar.cc/150?u=a042581f4e29026704a', bgImage: 'https://picsum.photos/seed/portrait4/400/500', imageHint: 'woman teacher' },
      { id: 'giulia-rossi', name: 'Giulia Rossi', specialty: 'Italian Culture Expert', avatar: 'https://i.pravatar.cc/150?u=a042581f4e29026704b', bgImage: 'https://picsum.photos/seed/portrait5/400/500', imageHint: 'woman professional' },
  ];

  const testimonials = [
    {
      name: 'Johnathan Doe',
      title: 'Spanish Student',
      quote: 'MetricVision LMS has completely transformed how I learn languages. The interactive lessons make it fun, and I can practice with native speakers anytime. Highly recommended!',
      avatar: 'https://i.pravatar.cc/150?u=johnathan'
    },
    {
      name: 'Mark Smith',
      title: 'French Student',
      quote: 'As someone who travels for work, being able to take lessons on the go is a game-changer. The platform is intuitive and the quality of instruction is top-notch.',
      avatar: 'https://i.pravatar.cc/150?u=mark'
    },
    {
      name: 'Sarah Lee',
      title: 'German Student',
      quote: "The personalized learning path helped me focus on my weak areas. I've progressed faster with MetricVision LMS than any other app I've tried.",
      avatar: 'https://i.pravatar.cc/150?u=sarah'
    },
    {
      name: 'Chen Wei',
      title: 'English Student',
      quote: "I love the community aspect. Connecting with other learners and instructors for practice sessions has been invaluable for building my confidence.",
      avatar: 'https://i.pravatar.cc/150?u=chen'
    },
    {
      name: 'Elena Petrova',
      title: 'Russian Student',
      quote: "The instructor feedback is incredibly detailed and helpful. It feels like I have a personal tutor guiding me every step of the way.",
      avatar: 'https://i.pravatar.cc/150?u=elena'
    },
    {
      name: 'David Kim',
      title: 'Korean Student',
      quote: "The flexibility of the schedule and the variety of courses available are fantastic. I can learn at my own pace, whenever I have free time.",
      avatar: 'https://i.pravatar.cc/150?u=david'
    }
  ];


  return (
    <main className="flex-1 bg-background">
      <div className="container mx-auto max-w-screen-xl px-4">
        {/* Hero Section */}
        <section id="home" className="grid items-center gap-8 py-12 md:py-28 lg:grid-cols-2 lg:gap-16">
          <div className="space-y-6 text-center lg:text-left">
            <h1 className="text-4xl font-extrabold tracking-tight md:text-5xl lg:text-6xl">
              Unlock a World of Languages with <span className="text-primary">MetricVision LMS</span>
            </h1>
            <p className="text-lg text-muted-foreground md:text-xl">
              Interactive courses, expert instructors, and a vibrant community to guide you to fluency. Start your language journey today.
            </p>
            <div className="flex flex-col gap-4 sm:flex-row sm:justify-center lg:justify-start">
              <Button asChild size="lg" className="rounded-full">
                <Link href="/signup">Get Started</Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="rounded-full">
                <Link href="/#features">Learn More</Link>
              </Button>
            </div>
          </div>
          <div className="flex justify-center">
            <Image
              src="https://picsum.photos/seed/language-hero/800/600"
              alt="Person learning a new language online"
              width={800}
              height={600}
              className="rounded-2xl shadow-2xl"
              data-ai-hint="language learning online"
            />
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="py-12 md:py-28">
          <div className="text-center">
            <h2 className="text-3xl font-bold md:text-4xl">Everything You Need to Become Fluent</h2>
            <p className="mt-4 text-lg text-muted-foreground">Powerful features to help you master any language.</p>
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

        {/* For Students / For Instructors Section */}
        <section className="py-12 md:py-28">
            <div className="grid grid-cols-1 gap-16 lg:grid-cols-2 lg:items-center">
                <Card className="p-8 shadow-lg">
                    <BookUser className="h-10 w-10 text-primary mb-4" />
                    <h3 className="text-2xl font-bold">For Students</h3>
                    <h4 className="text-lg text-muted-foreground mb-4">Your Personalized Language Journey</h4>
                    <p className="mb-6">We provide all the tools you need to succeed, from interactive lessons to progress tracking.</p>
                    <ul className="space-y-2 text-muted-foreground">
                        <li className="flex items-center gap-2"><Star className="h-4 w-4 text-primary" /> Engaging courses and interactive lessons</li>
                        <li className="flex items-center gap-2"><Star className="h-4 w-4 text-primary" /> Track your progress and earn achievements</li>
                        <li className="flex items-center gap-2"><Star className="h-4 w-4 text-primary" /> Personalized learning paths</li>
                    </ul>
                    <Button asChild className="mt-6"><Link href="#">Student features</Link></Button>
                </Card>
                 <Card className="p-8 shadow-lg">
                    <BarChart3 className="h-10 w-10 text-primary mb-4" />
                    <h3 className="text-2xl font-bold">For Instructors</h3>
                    <h4 className="text-lg text-muted-foreground mb-4">Empowering You to Teach</h4>
                    <p className="mb-6">Build and manage your courses with our powerful, easy-to-use tools for educators.</p>
                     <ul className="space-y-2 text-muted-foreground">
                        <li className="flex items-center gap-2"><Star className="h-4 w-4 text-primary" /> Create and manage your own courses</li>
                        <li className="flex items-center gap-2"><Star className="h-4 w-4 text-primary" /> Engage with students and track their progress</li>
                        <li className="flex items-center gap-2"><Star className="h-4 w-4 text-primary" /> Analyze course performance</li>
                    </ul>
                    <Button asChild className="mt-6"><Link href="#">Instructor features</Link></Button>
                </Card>
            </div>
        </section>

        {/* Courses Section */}
        <section id="courses" className="py-12 md:py-28">
            <div className="text-center">
                <h2 className="text-3xl font-bold md:text-4xl">Explore Our Courses</h2>
                <p className="mt-4 text-lg text-muted-foreground">Find the perfect course to start your language journey.</p>
            </div>
            <div className="mt-12">
                <Carousel
                    opts={{
                        align: "start",
                        loop: true,
                    }}
                    className="w-full"
                >
                    <CarouselContent>
                         {courses.map((course) => (
                            <CarouselItem key={course.id} className="md:basis-1/2 lg:basis-1/3">
                                <div className="p-1">
                                <Card className="flex flex-col overflow-hidden rounded-2xl shadow-lg transition-all hover:scale-105 hover:shadow-xl h-full">
                                    <CardHeader className="relative h-48 w-full p-0">
                                        <Image src={course.image} alt={course.title} fill className="object-cover" data-ai-hint={course.imageHint} />
                                    </CardHeader>
                                    <CardContent className="flex flex-1 flex-col p-6">
                                        <CardTitle className="mb-2 text-xl">{course.title}</CardTitle>
                                        <p className="flex-1 text-sm text-muted-foreground">{course.description}</p>
                                        <p className="mt-4 text-2xl font-bold">{course.price}</p>
                                    </CardContent>
                                    <CardFooter className="p-6 pt-0">
                                        <Button asChild className="w-full">
                                            <Link href="#">Enroll Now</Link>
                                        </Button>
                                    </CardFooter>
                                </Card>
                                </div>
                            </CarouselItem>
                        ))}
                    </CarouselContent>
                    <CarouselPrevious className="hidden md:flex" />
                    <CarouselNext className="hidden md:flex" />
                </Carousel>
                 <div className="mt-8 text-center">
                    <Button asChild variant="secondary">
                        <Link href="/student/courses">View all courses</Link>
                    </Button>
                </div>
            </div>
        </section>
        
        {/* Instructors Section */}
        <section id="instructors" className="py-12 md:py-28">
            <div className="text-center">
                <h2 className="text-3xl font-bold md:text-4xl">Meet Our Instructors</h2>
                <p className="mt-4 text-lg text-muted-foreground">Learn from experienced and passionate language professionals.</p>
            </div>
            <div className="mt-12">
                 <Carousel
                    opts={{
                        align: "start",
                        loop: true,
                    }}
                    className="w-full"
                >
                    <CarouselContent>
                        {instructors.map((instructor) => (
                            <CarouselItem key={instructor.name} className="sm:basis-1/2 md:basis-1/3 lg:basis-1/4">
                               <Link href={`/instructors/${instructor.id}`} className="block group p-1">
                                <Card className="relative h-[400px] overflow-hidden rounded-2xl shadow-lg transition-all group-hover:scale-105 group-hover:shadow-xl">
                                    <Image src={instructor.bgImage} alt={instructor.name} fill className="object-cover transition-transform group-hover:scale-110" data-ai-hint={instructor.imageHint}/>
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-black/0"></div>
                                    <CardContent className="absolute bottom-0 left-0 right-0 p-4 text-white">
                                      <div className="flex items-center justify-between">
                                        <div>
                                          <p className="font-bold text-lg">{instructor.name}</p>
                                          <p className="text-sm text-white/80">{instructor.specialty}</p>
                                        </div>
                                        <Avatar className="h-12 w-12 border-2 border-white/50">
                                          <AvatarImage src={instructor.avatar} alt={instructor.name} />
                                          <AvatarFallback>{instructor.name.charAt(0)}</AvatarFallback>
                                        </Avatar>
                                      </div>
                                    </CardContent>
                                </Card>
                               </Link>
                            </CarouselItem>
                        ))}
                    </CarouselContent>
                    <CarouselPrevious className="hidden md:flex" />
                    <CarouselNext className="hidden md:flex" />
                </Carousel>
            </div>
        </section>

        {/* Testimonials Section */}
        <section id="testimonials" className="py-12 md:py-28">
            <div className="text-center">
                <h2 className="text-3xl font-bold md:text-4xl">Loved by Learners Everywhere</h2>
                <p className="mt-4 text-lg text-muted-foreground">Don&apos;t just take our word for it. Here&apos;s what our students are saying.</p>
            </div>
            <div className="mt-12">
                 <Carousel
                    opts={{ align: "start", loop: true }}
                    plugins={[ Autoplay({ delay: 5000, stopOnInteraction: true }) ]}
                    className="w-full"
                >
                    <CarouselContent>
                        {testimonials.map((testimonial) => (
                            <CarouselItem key={testimonial.name} className="md:basis-1/2 lg:basis-1/3">
                                <div className="p-1 h-full">
                                    <Card className="p-6 h-full flex flex-col">
                                        <CardContent className="p-0 flex-1 flex flex-col">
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
                                            <blockquote className="border-l-4 border-primary pl-4 italic text-muted-foreground flex-1">
                                                &quot;{testimonial.quote}&quot;
                                            </blockquote>
                                        </CardContent>
                                    </Card>
                                </div>
                            </CarouselItem>
                        ))}
                    </CarouselContent>
                    <CarouselPrevious className="hidden md:flex" />
                    <CarouselNext className="hidden md:flex" />
                </Carousel>
            </div>
        </section>
      </div>
    </main>
  );
}

export default function LandingPage() {
    return (
        <PageLayout>
            <LandingPageContent />
        </PageLayout>
    )
}
