import { Header } from '@/components/layout/header';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import {
  LifeBuoy,
  BookOpen,
  CreditCard,
  Settings,
  Search,
  User,
} from 'lucide-react';

const supportTopics = [
  {
    title: 'Account',
    description: 'Manage your account settings and profile.',
    icon: User,
  },
  {
    title: 'Billing',
    description: 'Update payment methods and view invoices.',
    icon: CreditCard,
  },
  {
    title: 'Courses',
    description: 'Find help with course content and progress.',
    icon: BookOpen,
  },
  {
    title: 'Technical Issues',
    description: 'Get help with bugs and other technical problems.',
    icon: Settings,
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
                  <div className="grid gap-4 sm:grid-cols-2">
                    {supportTopics.map((topic) => (
                      <Card
                        key={topic.title}
                        className="cursor-pointer transition-all hover:shadow-md hover:-translate-y-1"
                      >
                        <CardHeader className="flex flex-row items-center gap-4">
                          <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                              <topic.icon className="h-6 w-6 text-primary" />
                          </div>
                          <div>
                              <CardTitle className="text-lg">{topic.title}</CardTitle>
                          </div>
                        </CardHeader>
                        <CardContent>
                            <p className="text-sm text-muted-foreground">{topic.description}</p>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Right Section: Contact Form */}
            <div className="grid auto-rows-max items-start gap-8">
              <Card className="rounded-2xl shadow-sm">
                <CardHeader>
                  <CardTitle>Contact Us</CardTitle>
                  <CardDescription>
                    Can't find what you're looking for? Send us a message.
                  </CardDescription>
                </CardHeader>
                <CardContent className="grid gap-4">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div className="space-y-2">
                          <label htmlFor="name">Name</label>
                          <Input id="name" placeholder="Your Name" />
                      </div>
                      <div className="space-y-2">
                          <label htmlFor="email">Email</label>
                          <Input id="email" type="email" placeholder="your@email.com" />
                      </div>
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="category">Category</label>
                    <Select>
                      <SelectTrigger id="category">
                        <SelectValue placeholder="Select a category" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="general">General Question</SelectItem>
                        <SelectItem value="technical">Technical Issue</SelectItem>
                        <SelectItem value="billing">Billing Inquiry</SelectItem>
                        <SelectItem value="feedback">Feedback</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="message">Message</label>
                    <Textarea
                      id="message"
                      placeholder="Please describe your issue..."
                      className="min-h-[120px]"
                    />
                  </div>
                </CardContent>
                <CardFooter className='flex-col items-start gap-2'>
                  <Button className="w-full">Submit Ticket</Button>
                  <p className="w-full text-center text-xs text-muted-foreground">
                    Our team usually replies within 24 hours.
                  </p>
                </CardFooter>
              </Card>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
