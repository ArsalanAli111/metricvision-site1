
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Trophy } from 'lucide-react';
import Image from 'next/image';
import PageLayout from '@/components/layout/page-layout';

function AchievementsPageContent() {
  const achievements = [
    { title: 'G2 High Performer', year: '2024', description: 'Recognized for high customer satisfaction and market presence in the Student Information Systems category.', link: '/solutions/g2-high-performer' },
    { title: 'Academic Advising Momentum Leader', year: '2024', description: 'Named a leader in the Academic Advising category based on user reviews and momentum.', link: '/solutions/academic-advising-momentum' },
    { title: 'Top 50 Education Technology', year: '2023', description: 'Listed as one of the top 50 most innovative companies in education technology by EdTech Weekly.' },
    { title: 'Best Customer Support', year: '2023', description: 'Awarded by SoftwareAdvice for outstanding customer support and user satisfaction.' },
  ];

  return (
    <div className="bg-muted/40">
      <div className="container mx-auto max-w-screen-lg px-4 py-12 md:py-20">
        <Card className="rounded-2xl shadow-lg">
          <CardHeader className="p-8 text-center">
            <h1 className="text-4xl font-bold tracking-tight md:text-5xl">Company Achievements Over The Years</h1>
            <p className="mt-4 text-lg text-muted-foreground">
              We are proud of the recognition we've received for our commitment to excellence.
            </p>
          </CardHeader>
          <CardContent className="p-8">
            <div className="space-y-8">
              {achievements.map(ach => (
                <Card key={ach.title} className="p-6 transition-shadow hover:shadow-md">
                    <div className="flex flex-col sm:flex-row items-center gap-6">
                        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary flex-shrink-0">
                            <Trophy className="h-8 w-8" />
                        </div>
                        <div className="flex-1 text-center sm:text-left">
                            <p className="font-bold text-xl">{ach.title} <span className="text-base font-normal text-muted-foreground">({ach.year})</span></p>
                            <p className="text-muted-foreground mt-1">{ach.description}</p>
                            {ach.link && (
                                <Button variant="link" asChild className="p-0 mt-2"><Link href={ach.link}>Learn More &rarr;</Link></Button>
                            )}
                        </div>
                    </div>
                </Card>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}


export default function AchievementsPage() {
    return (
        <PageLayout>
            <AchievementsPageContent />
        </PageLayout>
    )
}
