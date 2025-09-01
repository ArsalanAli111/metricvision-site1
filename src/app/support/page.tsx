import { Header } from '@/components/layout/header';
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
  BookUser,
  MessageCircleQuestion,
  Phone,
  ArrowRight,
} from 'lucide-react';
import Link from 'next/link';
import { Input } from '@/components/ui/input';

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

const contactMethods = [
  {
    title: 'Email Support',
    description: 'Get a response within 24 hours.',
    icon: BookUser,
    buttonText: 'Send Email',
  },
  {
    title: 'Live Chat',
    description: 'Chat with a support agent now.',
    icon: MessageCircleQuestion,
    buttonText: 'Start Chat',
  },
  {
    title: 'Phone Support',
    description: 'Mon-Fri, 9am-5pm EST.',
    icon: Phone,
    buttonText: 'Call Us',
  },
];

export default function SupportPage() {
  return (
    <div className="flex min-h-screen w-full flex-col bg-muted/40">
      <Header />
      <main className="flex-1 p-4 sm:px-6 md:gap-8 md:p-8">
        <div className="mx-auto w-full max-w-screen-xl">
          <div className="mb-8 text-center">
            <h1 className="text-4xl font-bold tracking-tight">Support Center</h1>
            <p className="mt-2 text-lg text-muted-foreground">
              Your one-stop resource for help and information.
            </p>
            <div className="relative mx-auto mt-6 max-w-2xl">
              <Input
                placeholder="Search for articles..."
                className="h-12 rounded-full bg-background/60 pl-12 text-base"
              />
              <Search className="absolute left-4 top-1/2 h-6 w-6 -translate-y-1/2 text-muted-foreground" />
            </div>
          </div>

          <div className="grid gap-8 lg:grid-cols-3">
            {/* Left Section: Knowledge Base */}
            <div className="grid auto-rows-max items-start gap-8 lg:col-span-2">
              {sections.map((section) => (
                 <Card key={section.value} className="rounded-2xl shadow-sm transition-all hover:shadow-lg">
                    <CardHeader>
                        <div className="flex items-center gap-3">
                            <section.icon className="h-6 w-6 text-primary" />
                            <div>
                                <CardTitle className="text-xl font-bold">{section.title}</CardTitle>
                                <CardDescription>{section.description}</CardDescription>
                            </div>
                        </div>
                    </CardHeader>
                    <CardContent>
                      <Accordion type="single" collapsible className="w-full">
                        {section.subtopics.map((subtopic) => (
                           <AccordionItem key={subtopic.title} value={subtopic.title}>
                             <AccordionTrigger className="font-semibold hover:no-underline">{subtopic.title}</AccordionTrigger>
                             <AccordionContent className="prose prose-sm max-w-none dark:prose-invert">
                                <p>Detailed content for &quot;{subtopic.title}&quot; would go here. This includes step-by-step instructions, explanations, and links to other resources if necessary.</p>
                                <p>For example, to update your profile, you would go to the profile page and click the save button after making your changes.</p>
                             </AccordionContent>
                           </AccordionItem>
                        ))}
                      </Accordion>
                    </CardContent>
                  </Card>
              ))}
            </div>

            {/* Right Section: Contact */}
            <div className="grid auto-rows-max items-start gap-8">
              <Card className="rounded-2xl shadow-sm">
                <CardHeader>
                  <CardTitle>Contact Support</CardTitle>
                  <CardDescription>
                    Can&apos;t find what you&apos;re looking for? Reach out to us.
                  </CardDescription>
                </CardHeader>
                <CardContent className="grid gap-4">
                  {contactMethods.map((method) => (
                    <Card
                      key={method.title}
                      className="transition-all hover:shadow-md"
                    >
                      <CardHeader className="flex flex-row items-center gap-4 pb-2">
                         <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                            <method.icon className="h-6 w-6 text-primary" />
                          </div>
                          <div>
                            <p className="font-semibold">{method.title}</p>
                            <p className="text-sm text-muted-foreground">{method.description}</p>
                          </div>
                      </CardHeader>
                      <CardContent>
                         <Button className="w-full" variant="secondary">{method.buttonText}</Button>
                      </CardContent>
                    </Card>
                  ))}
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
