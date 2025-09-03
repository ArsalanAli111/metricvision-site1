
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
  Mail,
  Phone,
  MapPin,
  MessageSquareText,
} from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import PageLayout from '@/components/layout/page-layout';


function ContactPageContent() {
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
    <div className="flex min-h-screen w-full flex-col bg-muted/40">
      <main className="flex-1 p-4 sm:px-6 md:p-8">
        <div className="mx-auto w-full max-w-screen-xl">
          <div className="mb-12 text-center">
            <h1 className="text-4xl font-bold tracking-tight md:text-5xl">
              Contact Us
            </h1>
            <p className="mt-4 text-lg text-muted-foreground">
              We&apos;d love to hear from you. Get in touch with the MetricVision LMS team.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:items-start">
            {/* Contact Form Column */}
            <div>
              <Card className="rounded-2xl shadow-sm transition-all hover:shadow-lg">
                <form onSubmit={handleSupportSubmit}>
                    <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <MessageSquareText className="h-6 w-6" />
                        Send us a Message
                    </CardTitle>
                    <CardDescription>
                        Fill out the form below and we&apos;ll get back to you as soon as possible.
                    </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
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
                            <Input id="subject" placeholder="What is your message about?" required />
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

            {/* Contact Info Column */}
            <div className="space-y-6">
                <Card className="rounded-2xl shadow-sm transition-all hover:shadow-lg">
                    <CardHeader>
                        <CardTitle>Contact Information</CardTitle>
                        <CardDescription>Find us at our office or drop us a line via email or phone.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="flex items-center gap-4">
                            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
                                <MapPin className="h-6 w-6" />
                            </div>
                            <div>
                                <p className="font-semibold">Our Office</p>
                                <p className="text-muted-foreground">123 Data Drive, Insight City, 45678</p>
                            </div>
                        </div>
                         <div className="flex items-center gap-4">
                            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
                                <Mail className="h-6 w-6" />
                            </div>
                            <div>
                                <p className="font-semibold">Email Us</p>
                                <p className="text-muted-foreground">admin@metricvision.com</p>
                            </div>
                        </div>
                         <div className="flex items-center gap-4">
                            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
                                <Phone className="h-6 w-6" />
                            </div>
                            <div>
                                <p className="font-semibold">Call Us</p>
                                <p className="text-muted-foreground">(123) 456-7890</p>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </div>

          </div>
        </div>
      </main>
    </div>
  );
}


export default function ContactPage() {
    return (
        <PageLayout>
            <ContactPageContent />
        </PageLayout>
    )
}
