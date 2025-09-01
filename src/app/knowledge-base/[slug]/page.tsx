import { Header } from '@/components/layout/header';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { getArticle, getRelatedArticles } from '@/lib/kb-articles.tsx';
import { ArrowLeft, FileText } from 'lucide-react';
import Link from 'next/link';
import { notFound } from 'next/navigation';

export default function ArticlePage({ params }: { params: { slug: string } }) {
  const article = getArticle(params.slug);

  if (!article) {
    notFound();
  }

  const relatedArticles = getRelatedArticles(params.slug);

  return (
    <div className="flex min-h-screen w-full flex-col bg-muted/40">
      <Header />
      <main className="flex-1 p-4 sm:px-6 md:gap-8 md:p-8">
        <div className="mx-auto grid w-full max-w-screen-xl grid-cols-1 gap-8 lg:grid-cols-3">
          {/* Main Content */}
          <div className="lg:col-span-2">
             <div className="mb-4">
              <Link
                href="/knowledge-base"
                className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary"
              >
                <ArrowLeft className="h-4 w-4" />
                Back to Knowledge Base
              </Link>
            </div>
            <Card className="rounded-2xl shadow-sm">
              <CardHeader>
                <CardTitle className="text-3xl font-bold">{article.title}</CardTitle>
                <CardDescription>
                  Last updated on <time dateTime={article.lastUpdated}>{article.lastUpdated}</time>
                </CardDescription>
              </CardHeader>
              <CardContent className="prose prose-lg max-w-none dark:prose-invert">
                {article.content}
              </CardContent>
            </Card>
          </div>
          {/* Sidebar */}
          <div className="grid auto-rows-max items-start gap-8">
             <Card className="rounded-2xl shadow-sm">
                 <CardHeader>
                    <CardTitle>Related Articles</CardTitle>
                 </CardHeader>
                 <CardContent>
                    <ul className="space-y-3">
                        {relatedArticles.map((relatedArticle) => (
                           <li key={relatedArticle.slug}>
                             <Link
                                href={`/knowledge-base/${relatedArticle.slug}`}
                                className="group flex items-center gap-3 rounded-md p-2 text-muted-foreground transition-colors hover:bg-muted/50 hover:text-primary"
                             >
                                <FileText className="h-5 w-5 shrink-0" />
                                <span className="flex-1">{relatedArticle.title}</span>
                             </Link>
                           </li>
                        ))}
                    </ul>
                 </CardContent>
             </Card>
          </div>
        </div>
      </main>
    </div>
  );
}
