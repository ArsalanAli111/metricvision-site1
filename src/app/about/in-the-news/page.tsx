
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import Image from 'next/image';
import PageLayout from '@/components/layout/page-layout';


function InTheNewsPageContent() {
    const articles = [
        { source: 'TechCrunch', title: 'MetricVision LMS raises $20M to bring AI-powered analytics to the masses', date: 'October 15, 2024', image: 'https://picsum.photos/seed/news1/200' },
        { source: 'Forbes', title: 'How MetricVision LMS is changing the game for small business intelligence', date: 'September 30, 2024', image: 'https://picsum.photos/seed/news2/200' },
        { source: 'Data Engineering Weekly', title: 'A deep dive into MetricVision LMS\'s real-time data architecture', date: 'September 5, 2024', image: 'https://picsum.photos/seed/news3/200' }
    ];
  return (
    <div className="bg-muted/40">
      <div className="container mx-auto max-w-screen-lg px-4 py-12 md:py-20">
        <Card className="rounded-2xl shadow-lg">
          <CardHeader className="p-8 text-center">
            <h1 className="text-4xl font-bold tracking-tight md:text-5xl">In The News</h1>
            <p className="mt-4 text-lg text-muted-foreground">
              See what the world is saying about MetricVision LMS.
            </p>
          </CardHeader>
          <CardContent className="p-8">
            <div className="space-y-8">
              {articles.map(article => (
                <Card key={article.title} className="flex flex-col sm:flex-row items-center gap-6 p-6 transition-shadow hover:shadow-md">
                    <Image src={article.image} alt={article.source} width={150} height={100} className="rounded-lg object-cover" />
                    <div className="flex-1">
                        <p className="font-semibold text-primary">{article.source}</p>
                        <h3 className="text-xl font-bold leading-tight">{article.title}</h3>
                        <p className="text-sm text-muted-foreground mt-1">{article.date}</p>
                        <Button variant="link" asChild className="p-0 mt-2"><Link href="#">Read Article &rarr;</Link></Button>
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


export default function InTheNewsPage() {
    return (
        <PageLayout>
            <InTheNewsPageContent />
        </PageLayout>
    )
}
