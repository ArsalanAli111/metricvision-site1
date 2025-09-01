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
import { FileText, Search } from 'lucide-react';
import Link from 'next/link';

const knowledgeBaseSections = [
  {
    title: 'Getting Started',
    description: 'Step-by-step guides to get you up and running.',
    articles: [
      { title: 'Creating your LangLearn Account', href: '#' },
      { title: 'Navigating the Dashboard', href: '#' },
      { title: 'How to Enroll in Your First Course', href: '#' },
      { title: 'Setting Up Your Profile', href: '#' },
    ],
  },
  {
    title: 'Account Setup & Login',
    description: 'Manage your account and security settings.',
    articles: [
      { title: 'How to Change Your Password', href: '#' },
      { title: 'Enabling Two-Factor Authentication', href: '#' },
      { title: 'What to Do if You Can\'t Log In', href: '#' },
      { title: 'Updating Your Email Address', href: '#' },
    ],
  },
  {
    title: 'Troubleshooting Common Issues',
    description: 'Find solutions to frequent problems.',
    articles: [
      { title: 'Video Playback Issues', href: '#' },
      { title: 'Problems with Lesson Scheduling', href: '#' },
      { title: 'Fixing Notification Errors', href: '#' },
      { title: 'Resolving Payment Failures', href: '#' },
    ],
  },
  {
    title: 'Feature Guides',
    description: 'Learn how to use all of our features.',
    articles: [
      { title: 'Using the Messaging System', href: '#' },
      { title: 'Tracking Your Progress with Charts', href: '#' },
      { title: 'How the Leaderboard Works', href: '#' },
      { title: 'Downloading Course Certificates', href: '#' },
    ],
  },
];

export default function KnowledgeBasePage() {
  return (
    <div className="flex min-h-screen w-full flex-col bg-muted/40">
      <Header />
      <main className="flex-1 p-4 sm:px-6 md:gap-8 md:p-8">
        <div className="mx-auto w-full max-w-screen-xl">
          <div className="mb-8 text-center">
            <h1 className="text-4xl font-bold tracking-tight">Knowledge Base</h1>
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

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            {knowledgeBaseSections.map((section) => (
              <Card key={section.title} className="rounded-2xl shadow-sm transition-all hover:shadow-lg">
                <CardHeader>
                  <CardTitle className="text-xl font-bold">{section.title}</CardTitle>
                  <CardDescription>{section.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    {section.articles.map((article) => (
                      <li key={article.title}>
                        <Link
                          href={article.href}
                          className="group flex items-center gap-3 rounded-md p-2 text-muted-foreground transition-colors hover:bg-muted/50 hover:text-primary"
                        >
                          <FileText className="h-5 w-5 shrink-0" />
                          <span className="flex-1">{article.title}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
