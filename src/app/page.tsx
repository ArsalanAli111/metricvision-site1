
'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';
import { ArrowRight, Video, Users, GraduationCap, Star, BookUser, BarChart3 } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

export default function LandingPage() {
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
  
  const studentFeatures = {
      title: 'Your Personalized Language Journey',
      description: 'We provide all the tools you need to succeed, from interactive lessons to progress tracking.',
      image: { src: 'https://picsum.photos/seed/student-features/800/600', hint: 'student learning' },
      items: [
          { icon: GraduationCap, text: 'Engaging courses and interactive lessons' },
          { icon: Star, text: 'Track your progress and earn achievements' },
          { icon: BarChart3, text: 'Personalized learning paths' },
      ]
  };

  const instructorFeatures = {
      title: 'Empowering You to Teach',
      description: 'Build and manage your courses with our powerful, easy-to-use tools for educators.',
      image: { src: 'https://picsum.photos/seed/instructor-features/800/600', hint: 'teacher online' },
      items: [
          { icon: BookUser, text: 'Create and manage your own courses' },
          { icon: Users, text: 'Engage with students and track their progress' },
          { icon: BarChart3, text: 'Analyze course performance' },
      ]
  };
  
  const instructors = [
    { id: 'maria-garcia', name: 'Maria Garcia', specialty: 'Spanish Grammar Expert', avatar: 'https://picsum.photos/id/1027/200/200' },
    { id: 'jean-dupont', name: 'Jean Dupont', specialty: 'Conversational French Pro', avatar: 'https://picsum.photos/id/1005/200/200' },
    { id: 'klaus-mueller', name: 'Klaus Mueller', specialty: 'German for Business', avatar: 'https://picsum.photos/id/1011/200/200' },
    { id: 'yuki-tanaka', name: 'Yuki Tanaka', specialty: 'Japanese (JLPT N5)', avatar: 'https://picsum.photos/id/1035/200/200' },
    { id: 'giulia-rossi', name: 'Giulia Rossi', specialty: 'Italian Culture Expert', avatar: 'https://picsum.photos/id/1025/200/200' },
  ];

  const courses = [
      { id: 1, title: "Spanish B2: Fluency Practice", description: "Master advanced conversational skills.", price: "$49", image: "https://picsum.photos/seed/course1/600/400", imageHint: "spain architecture" },
      { id: 2, title: "French A1: The Complete Beginner's Guide", description: "Start your journey with French basics.", price: "$29", image: "https://picsum.photos/seed/course2/600/400", imageHint: "paris street" },
      { id: 3, title: "German for Business Professionals", description: "Learn professional German communication.", price: "$59", image: "https://picsum.photos/seed/course3/600/400", imageHint: "business meeting" },
      { id: 4, title: "Japanese N5: Introduction to Kanji", description: "A beginner-friendly introduction to Kanji.", price: "$39", image: "https://picsum.photos/seed/course4/600/400", imageHint: "japan temple" },
      { id: 5, title: "Italian for Travelers", description: "Learn essential phrases for your trip to Italy.", price: "$25", image: "https://picsum.photos/seed/course5/600/400", imageHint: "italy coast" },
      { id: 6, title: "Conversational English: Advanced Topics", description: "Discuss complex topics with confidence.", price: "$49", image: "https://picsum.photos/seed/course6/600/400", imageHint: "london street" },
      { id: 7, title: "Mandarin Chinese: HSK 1", description: "Begin your journey into Mandarin.", price: "$35", image: "https://picsum.photos/seed/course7/600/400", imageHint: "china great wall" },
      { id: 8, title: "Portuguese for Beginners", description: "A comprehensive guide to European Portuguese.", price: "$29", image: "https://picsum.photos/seed/course8/600/400", imageHint: "lisbon portugal" },
  ];

  const testimonials = [
    {
      name: 'Johnathan Doe',
      title: 'Spanish Student',
      quote: 'LangLearn has completely transformed how I learn languages. The interactive lessons make it fun, and I can practice with native speakers anytime. Highly recommended!',
      avatar: 'https://i.pravatar.cc/150?u=johnathan'
    },
    {
      name: 'Mark Smith',
      title: 'French Student',
      quote: 'As someone who travels for work, being able to take lessons on the go is a game-changer. The platform is intuitive and the quality of instruction is top-notch.',
      avatar: 'https://i.pravatar.cc/150?u=mark'
    }
  ];


  return (
    <main className="flex-1 bg-background">
      <div className="container mx-auto max-w-screen-xl px-4">
        {/* Hero Section */}
        <section id="home" className="grid items-center gap-8 py-12 md:py-28 lg:grid-cols-2 lg:gap-16">
          <div className="space-y-6 text-center lg:text-left">
            <h1 className="text-4xl font-extrabold tracking-tight md:text-5xl lg:text-6xl">
              Unlock a World of Languages with <span className="text-primary">LangLearn</span>
            </h1>
            <p className="text-lg text-muted-foreground md:text-xl">
              Interactive courses, expert instructors, and a vibrant community to guide you to fluency. Start your language journey today.
            </p>
            <div className="flex flex-col gap-4 sm:flex-row sm:justify-center lg:justify-start">
              <Button asChild size="lg" className="rounded-full">
                <Link href="/signup">Get Started <ArrowRight className="ml-2 h-5 w-5" /></Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="rounded-full">
                <Link href="#features">Learn More</Link>
              </Button>
            </div>
          </div>
          <div className="flex justify-center">
            <Image
              src="https://picsum.photos/seed/language/800/600"
              alt="Person learning a new language online"
              width={800}
              height={600}
              className="rounded-2xl shadow-2xl"
              data-ai-hint="language learning"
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

        {/* Student Features Section */}
        <section id="for-students" className="py-12 md:py-28">
            <div className="grid items-center gap-12 rounded-2xl bg-muted/40 p-8 md:grid-cols-2">
                <div>
                    <h2 className="text-3xl font-bold">For Students</h2>
                    <h3 className="mt-2 text-2xl font-semibold text-primary">{studentFeatures.title}</h3>
                    <p className="mt-4 text-muted-foreground">{studentFeatures.description}</p>
                    <ul className="mt-6 space-y-4">
                        {studentFeatures.items.map(item => (
                            <li key={item.text} className="flex items-center gap-3">
                                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-primary">
                                    <item.icon className="h-5 w-5" />
                                </div>
                                <span className="font-medium">{item.text}</span>
                            </li>
                        ))}
                    </ul>
                </div>
                <Image src={studentFeatures.image.src} alt="Student features" width={800} height={600} className="rounded-xl shadow-lg" data-ai-hint={studentFeatures.image.hint} />
            </div>
        </section>

        {/* Instructor Features Section */}
        <section id="for-instructors" className="py-12 md:py-28">
            <div className="grid items-center gap-12 rounded-2xl bg-muted/40 p-8 md:grid-cols-2">
                 <Image src={instructorFeatures.image.src} alt="Instructor features" width={800} height={600} className="rounded-xl shadow-lg order-last md:order-first" data-ai-hint={instructorFeatures.image.hint} />
                <div>
                    <h2 className="text-3xl font-bold">For Instructors</h2>
                    <h3 className="mt-2 text-2xl font-semibold text-primary">{instructorFeatures.title}</h3>
                    <p className="mt-4 text-muted-foreground">{instructorFeatures.description}</p>
                    <ul className="mt-6 space-y-4">
                        {instructorFeatures.items.map(item => (
                            <li key={item.text} className="flex items-center gap-3">
                                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-primary">
                                    <item.icon className="h-5 w-5" />
                                </div>
                                <span className="font-medium">{item.text}</span>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </section>

        {/* Courses Section with Slider */}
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
                                    <Card className="flex h-full flex-col overflow-hidden rounded-2xl shadow-lg transition-all hover:scale-105 hover:shadow-xl">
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
                                            <p className="text-muted-foreground">{course.description}</p>
                                            <p className="mt-4 text-2xl font-bold">{course.price}</p>
                                        </CardContent>
                                        <CardFooter className="p-6 pt-0">
                                            <Button asChild className="w-full">
                                                <Link href={`/student/courses/${course.id}`}>Enroll Now</Link>
                                            </Button>
                                        </CardFooter>
                                    </Card>
                                </div>
                            </CarouselItem>
                        ))}
                    </CarouselContent>
                    <CarouselPrevious className="ml-12" />
                    <CarouselNext className="mr-12" />
                </Carousel>
            </div>
             <div className="mt-12 text-center">
                <Button asChild variant="outline" size="lg">
                    <Link href="/student/courses">View all courses</Link>
                </Button>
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
                    opts={{ align: "start" }}
                    className="w-full"
                >
                    <CarouselContent>
                        {instructors.map((instructor) => (
                            <CarouselItem key={instructor.id} className="basis-full sm:basis-1/2 md:basis-1/3 lg:basis-1/4">
                                <div className="p-1">
                                    <Link href={`/instructors/${instructor.id}`} className="group block">
                                        <Card className="flex flex-col overflow-hidden text-center transition-all group-hover:scale-105 group-hover:shadow-xl">
                                            <CardContent className="flex flex-1 flex-col p-0">
                                                <Image
                                                    src={instructor.avatar}
                                                    alt={instructor.name}
                                                    width={300}
                                                    height={300}
                                                    className="mx-auto aspect-square w-full object-cover"
                                                    data-ai-hint="person portrait"
                                                />
                                                <div className="p-4 flex-1 flex flex-col">
                                                    <h3 className="text-lg font-semibold">{instructor.name}</h3>
                                                    <p className="text-sm text-primary flex-1">{instructor.specialty}</p>
                                                </div>
                                            </CardContent>
                                        </Card>
                                    </Link>
                                </div>
                            </CarouselItem>
                        ))}
                    </CarouselContent>
                    <CarouselPrevious className="ml-12" />
                    <CarouselNext className="mr-12" />
                </Carousel>
            </div>
        </section>
        
        {/* Testimonials Section */}
        <section id="contact" className="py-12 md:py-28">
            <div className="text-center">
                <h2 className="text-3xl font-bold md:text-4xl">Loved by Learners Everywhere</h2>
                <p className="mt-4 text-lg text-muted-foreground">Don't just take our word for it. Here's what our students are saying.</p>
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
