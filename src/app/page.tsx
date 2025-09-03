
'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowRight, CheckCircle, Video, Users, GraduationCap, Star, BookUser, BarChart3 } from 'lucide-react';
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
    { name: 'Maria Garcia', specialty: 'Spanish Grammar', avatar: 'https://picsum.photos/id/1027/200/200' },
    { name: 'Jean Dupont', specialty: 'Conversational French', avatar: 'https://picsum.photos/id/1005/200/200' },
    { name: 'Klaus Mueller', specialty: 'German for Business', avatar: 'https://picsum.photos/id/1011/200/200' },
    { name: 'Yuki Tanaka', specialty: 'Japanese (JLPT N5)', avatar: 'https://picsum.photos/id/1035/200/200' },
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
                <CardDescription>{feature.description}</CardDescription>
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

        {/* Screenshot Section */}
        <section id="screenshots" className="py-12 md:py-28">
            <div className="grid items-center gap-12 lg:grid-cols-2">
                <div className="space-y-6 text-center lg:text-left">
                    <h2 className="text-3xl font-bold md:text-4xl">See LangLearn in Action</h2>
                    <p className="mt-4 text-lg text-muted-foreground">
                        A glimpse into our clean, intuitive, and powerful learning interface, designed to keep you focused and engaged.
                    </p>
                </div>
                <div className="relative mx-auto w-full max-w-4xl">
                    <div className="rounded-xl border bg-muted/30 p-2 shadow-2xl">
                        <div className="flex items-center gap-1.5 rounded-t-lg bg-muted p-2">
                            <div className="h-3 w-3 rounded-full bg-red-500"></div>
                            <div className="h-3 w-3 rounded-full bg-yellow-500"></div>
                            <div className="h-3 w-3 rounded-full bg-green-500"></div>
                        </div>
                        <Image
                            src="https://picsum.photos/seed/interface/1200/675"
                            alt="App Interface"
                            width={1200}
                            height={675}
                            className="rounded-b-lg"
                            data-ai-hint="app interface"
                        />
                    </div>
                </div>
            </div>
        </section>

        {/* Instructors Section */}
        <section id="instructors" className="py-12 md:py-28">
            <div className="text-center">
                <h2 className="text-3xl font-bold md:text-4xl">Meet Our Instructors</h2>
                <p className="mt-4 text-lg text-muted-foreground">Learn from experienced and passionate language professionals.</p>
            </div>
            <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
                {instructors.map((instructor) => (
                    <Card key={instructor.name} className="overflow-hidden text-center transition-all hover:scale-105 hover:shadow-xl">
                        <CardContent className="p-0">
                            <Image
                                src={instructor.avatar}
                                alt={instructor.name}
                                width={200}
                                height={200}
                                className="mx-auto aspect-square w-full object-cover"
                                data-ai-hint="person portrait"
                            />
                            <div className="p-4">
                                <h3 className="text-lg font-semibold">{instructor.name}</h3>
                                <p className="text-sm text-primary">{instructor.specialty}</p>
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </section>
        
        {/* Pricing Section */}
        <section id="pricing" className="py-12 md:py-28">
          <div className="text-center">
            <h2 className="text-3xl font-bold md:text-4xl">Simple, Transparent Pricing</h2>
            <p className="mt-4 text-lg text-muted-foreground">Choose the plan that's right for you.</p>
          </div>
          <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            <Card className="flex flex-col rounded-2xl shadow-lg">
                <CardHeader className="text-center">
                    <CardTitle className="text-2xl">Basic</CardTitle>
                    <CardDescription>For casual learners just getting started.</CardDescription>
                </CardHeader>
                <CardContent className="flex flex-1 flex-col space-y-6">
                    <p className="text-center"><span className="text-4xl font-bold">$15</span> / month</p>
                    <ul className="space-y-3 text-muted-foreground">
                        <li className="flex items-center"><CheckCircle className="mr-2 h-5 w-5 text-green-500" /> Access to 1 language</li>
                        <li className="flex items-center"><CheckCircle className="mr-2 h-5 w-5 text-green-500" /> Standard lessons</li>
                        <li className="flex items-center"><CheckCircle className="mr-2 h-5 w-5 text-green-500" /> Basic progress tracking</li>
                        <li className="flex items-center"><CheckCircle className="mr-2 h-5 w-5 text-green-500" /> Community Support</li>
                    </ul>
                </CardContent>
                <CardFooter>
                    <Button className="w-full" variant="outline">Choose Plan</Button>
                </CardFooter>
            </Card>
             <Card className="flex flex-col rounded-2xl border-2 border-primary shadow-2xl">
                <CardHeader className="text-center">
                    <CardTitle className="text-2xl">Premium</CardTitle>
                    <CardDescription>For serious learners who want to achieve fluency.</CardDescription>
                </CardHeader>
                <CardContent className="flex flex-1 flex-col space-y-6">
                    <p className="text-center"><span className="text-4xl font-bold">$29</span> / month</p>
                    <ul className="space-y-3 text-muted-foreground">
                        <li className="flex items-center"><CheckCircle className="mr-2 h-5 w-5 text-green-500" /> Access to all languages</li>
                        <li className="flex items-center"><CheckCircle className="mr-2 h-5 w-5 text-green-500" /> Personalized AI learning paths</li>
                        <li className="flex items-center"><CheckCircle className="mr-2 h-5 w-5 text-green-500" /> Live practice sessions</li>
                        <li className="flex items-center"><CheckCircle className="mr-2 h-5 w-5 text-green-500" /> Priority Support</li>
                    </ul>
                </CardContent>
                <CardFooter>
                    <Button className="w-full">Choose Plan</Button>
                </CardFooter>
            </Card>
             <Card className="flex flex-col rounded-2xl shadow-lg">
                <CardHeader className="text-center">
                    <CardTitle className="text-2xl">Family</CardTitle>
                    <CardDescription>For the whole family to learn together.</CardDescription>
                </CardHeader>
                <CardContent className="flex flex-1 flex-col space-y-6">
                    <p className="text-center"><span className="text-4xl font-bold">$49</span> / month</p>
                     <ul className="space-y-3 text-muted-foreground">
                        <li className="flex items-center"><CheckCircle className="mr-2 h-5 w-5 text-green-500" /> All Premium features</li>
                        <li className="flex items-center"><CheckCircle className="mr-2 h-5 w-5 text-green-500" /> Up to 5 family members</li>
                        <li className="flex items-center"><CheckCircle className="mr-2 h-5 w-5 text-green-500" /> Shared progress dashboard</li>
                        <li className="flex items-center"><CheckCircle className="mr-2 h-5 w-5 text-green-500" /> Dedicated family support</li>
                    </ul>
                </CardContent>
                <CardFooter>
                    <Button className="w-full" variant="outline">Contact Us</Button>
                </CardFooter>
            </Card>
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
