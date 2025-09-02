
'use client';

import * as React from 'react';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import {
  LifeBuoy,
  BookOpen,
  CreditCard,
  Settings,
  Search,
  User,
  MessageSquareText,
} from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';


const sections = [
  {
    value: 'getting-started',
    title: 'Getting Started',
    icon: LifeBuoy,
    description: 'Step-by-step guides for new users.',
    subtopics: [
      { title: 'Creating your LangLearn Account' },
      { title: 'Navigating the Dashboard' },
      { title: 'How to Enroll in Your First Course' },
      { title: 'Setting Up Your Profile' },
    ],
  },
  {
    value: 'account',
    title: 'Account',
    icon: User,
    description: 'How to create, log in, and manage accounts.',
    subtopics: [
      { title: 'Update Profile Information' },
      { title: 'Change Password' },
      { title: 'Two-Factor Authentication' },
      { title: 'Account Deactivation' },
    ],
  },
  {
    value: 'billing',
    title: 'Billing',
    icon: CreditCard,
    description: 'Manage your subscription and payment details.',
    subtopics: [
      { title: 'Payment Methods' },
      { title: 'Invoice History' },
      { title: 'Subscription Plans' },
      { title: 'Refund Requests' },
    ],
  },
  {
    value: 'courses',
    title: 'Courses',
    icon: BookOpen,
    description: 'Everything about your learning experience.',
    subtopics: [
      { title: 'Course Enrollment' },
      { title: 'Progress Tracking' },
      { title: 'Course Materials' },
      { title: 'Certificate & Completion' },
    ],
  },
  {
    value: 'technical-issues',
    title: 'Technical Issues',
    icon: Settings,
    description: 'Solutions for frequent problems.',
    subtopics: [
      { title: 'Reporting a Bug' },
      { title: 'Troubleshooting App Errors' },
      { title: 'Connectivity Issues' },
      { title: 'Device Compatibility' },
    ],
  },
];

export default function SupportPage() {
  const { toast } = useToast();

  const handleSupportSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    // In a real app, you'd handle form data submission here (e.g., via an API call).
    toast({
      title: 'Message Sent!',
      description: "Thanks for reaching out. We'll get back to you within 24 hours.",
    });
    // Reset the form fields after submission
    (event.target as HTMLFormElement).reset();
  };

  return (
    <div className="flex min-h-screen w-full flex-col bg-background">
      <main className="flex-1 p-4 sm:px-6 md:gap-8 md:p-8">
        <div className="mx-auto w-full max-w-screen-xl">
          <div className="mb-12 text-center">
            <h1 className="text-4xl font-bold tracking-tight md:text-5xl">
              Support Center
            </h1>
            <p className="mt-4 text-lg text-muted-foreground">
              Your one-stop resource for help and information.
            </p>
            <div className="relative mx-auto mt-8 max-w-2xl">
              <Input
                placeholder="Search for articles..."
                className="h-12 rounded-full bg-muted/50 pl-12 text-base"
              />
              <Search className="absolute left-4 top-1/2 h-6 w-6 -translate-y-1/2 text-muted-foreground" />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-3 lg:items-start">
            {/* Knowledge Base Columns */}
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:col-span-2">
              {sections.map((section) => (
                <Card
                  key={section.value}
                  className="rounded-2xl shadow-sm transition-all hover:shadow-lg"
                >
                  <CardHeader>
                    <div className="flex items-center gap-4">
                      <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                        <section.icon className="h-6 w-6 text-primary" />
                      </div>
                      <div>
                        <CardTitle className="text-xl font-bold">
                          {section.title}
                        </CardTitle>
                        <CardDescription>
                          {section.description}
                        </CardDescription>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <Accordion type="single" collapsible className="w-full">
                      {section.subtopics.map((subtopic) => (
                        <AccordionItem
                          key={subtopic.title}
                          value={subtopic.title}
                        >
                          <AccordionTrigger className="text-left font-semibold hover:no-underline">
                            {subtopic.title}
                          </AccordionTrigger>
                          <AccordionContent className="prose prose-sm max-w-none text-muted-foreground">
                            <p>
                              Detailed content for &quot;{subtopic.title}
                              &quot; would go here. This includes
                              step-by-step instructions, explanations, and
                              links to other resources if necessary.
                            </p>
                            <p>
                              For example, to update your profile, you would
                              go to the profile page and click the save
                              button after making your changes.
                            </p>
                          </AccordionContent>
                        </AccordionItem>
                      ))}
                    </Accordion>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Contact Support Column */}
            <div className="lg:sticky lg:top-24">
              <Card className="rounded-2xl shadow-sm transition-all hover:shadow-lg">
                <form onSubmit={handleSupportSubmit}>
                    <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <MessageSquareText className="h-6 w-6" />
                        Send us a Message
                    </CardTitle>
                    <CardDescription>
                        Can&apos;t find what you&apos;re looking for? Reach out
                        and we&apos;ll get back to you.
                    </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                    <div className="grid grid-cols-1 gap-4">
                        <div className="space-y-2">
                        <Label htmlFor="name">Name</Label>
                        <Input id="name" placeholder="Enter your name" required />
                        </div>
                        <div className="space-y-2">
                        <Label htmlFor="email">Email</Label>
                        <Input
                            id="email"
                            type="email"
                            placeholder="Enter your email"
                            required
                        />
                        </div>
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="subject">Subject</Label>
                        <Select required>
                        <SelectTrigger id="subject">
                            <SelectValue placeholder="Select a topic" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="general">General Inquiry</SelectItem>
                            <SelectItem value="billing">Billing Issue</SelectItem>
                            <SelectItem value="technical">Technical Support</SelectItem>
                            <SelectItem value="course">Course Question</SelectItem>
                        </SelectContent>
                        </Select>
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="message">Message</Label>
                        <Textarea
                        id="message"
                        placeholder="Describe your issue or question..."
                        className="min-h-[120px]"
                        required
                        />
                    </div>
                    <Button type="submit" className="w-full">
                        Send Message
                    </Button>
                    </CardContent>
                </form>
              </Card>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
