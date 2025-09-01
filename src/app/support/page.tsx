import { Header } from '@/components/layout/header';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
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
} from 'lucide-react';
import Link from 'next/link';

const faqSections = [
  {
    value: 'knowledge-base',
    title: 'Knowledge Base',
    icon: LifeBuoy,
    subtopics: [
      'Getting Started',
      'Account Setup & Login',
      'Troubleshooting Common Issues',
      'Feature Guides',
    ],
  },
  {
    value: 'account',
    title: 'Account',
    icon: User,
    subtopics: [
      'Update Profile Information',
      'Change Password',
      'Two-Factor Authentication',
      'Account Deactivation',
    ],
  },
  {
    value: 'billing',
    title: 'Billing',
    icon: CreditCard,
    subtopics: [
      'Payment Methods',
      'Invoice History',
      'Subscription Plans',
      'Refund Requests',
    ],
  },
  {
    value: 'courses',
    title: 'Courses',
    icon: BookOpen,
    subtopics: [
      'Course Enrollment',
      'Progress Tracking',
      'Course Materials',
      'Certificate & Completion',
    ],
  },
  {
    value: 'technical-issues',
    title: 'Technical Issues',
    icon: Settings,
    subtopics: [
      'Reporting a Bug',
      'Troubleshooting App Errors',
      'Connectivity Issues',
      'Device Compatibility',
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
          <div className="mb-8">
            <h1 className="text-3xl font-bold tracking-tight">Support</h1>
            <p className="text-lg text-muted-foreground">
              Find answers to your questions or reach out to our support team.
            </p>
          </div>

          <div className="grid gap-8 lg:grid-cols-3">
            {/* Left Section: Knowledge Base */}
            <div className="grid auto-rows-max items-start gap-8 lg:col-span-2">
              <Card className="rounded-2xl shadow-sm">
                <CardHeader>
                  <CardTitle>Knowledge Base</CardTitle>
                  <CardDescription>
                    Search for articles and frequently asked questions.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="relative mb-6">
                    <Input
                      placeholder="Search for help..."
                      className="pl-10"
                    />
                    <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
                  </div>
                  <Accordion
                    type="single"
                    collapsible
                    className="w-full"
                    defaultValue="knowledge-base"
                  >
                    {faqSections.map((section) => (
                      <AccordionItem
                        key={section.value}
                        value={section.value}
                      >
                        <AccordionTrigger className="text-lg font-semibold hover:no-underline">
                          <div className="flex items-center gap-3">
                            <section.icon className="h-5 w-5 text-primary" />
                            {section.title}
                          </div>
                        </AccordionTrigger>
                        <AccordionContent className="pl-8">
                          <ul className="list-disc space-y-2 pl-5 text-muted-foreground">
                            {section.subtopics.map((subtopic) => (
                              <li key={subtopic}>
                                <Link
                                  href="#"
                                  className="hover:text-primary hover:underline"
                                >
                                  {subtopic}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </AccordionContent>
                      </AccordionItem>
                    ))}
                  </Accordion>
                </CardContent>
              </Card>
            </div>

            {/* Right Section: Contact Form */}
            <div className="grid auto-rows-max items-start gap-8">
              <Card className="rounded-2xl shadow-sm">
                <CardHeader>
                  <CardTitle>Contact Support</CardTitle>
                  <CardDescription>
                    Can't find what you're looking for? Reach out to us.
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
