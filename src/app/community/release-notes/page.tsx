
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import PageLayout from '@/components/layout/page-layout';


function ReleaseNotesPageContent() {
    const releases = [
        {
            version: 'v2.1.0',
            date: 'October 25, 2024',
            notes: [
                { type: 'New', text: 'Introduced AI-powered forecasting for student enrollment and retention.' },
                { type: 'Improved', text: 'Dashboard loading times have been improved by up to 30%.' },
                { type: 'Fixed', text: 'Resolved a bug where scheduled email reports would sometimes fail to send.' }
            ]
        },
        {
            version: 'v2.0.5',
            date: 'October 10, 2024',
            notes: [
                { type: 'New', text: 'Added a new Canvas LMS connector for seamless data integration.' },
                { type: 'Improved', text: 'Enhanced the UI for creating and customizing dashboard widgets.' },
                { type: 'Fixed', text: 'Fixed an issue with date range filters not applying correctly on shared dashboards.' }
            ]
        }
    ];

  return (
    <div className="bg-muted/40">
      <div className="container mx-auto max-w-screen-lg px-4 py-12 md:py-20">
        <Card className="rounded-2xl shadow-lg">
          <CardHeader className="p-8 text-center">
            <h1 className="text-4xl font-bold tracking-tight md:text-5xl">Release Notes</h1>
            <p className="mt-4 text-lg text-muted-foreground">
              See what's new, improved, and fixed in MetricVision LMS.
            </p>
          </CardHeader>
          <CardContent className="p-8">
            <div className="space-y-12">
                {releases.map(release => (
                    <div key={release.version}>
                        <div className="flex items-baseline gap-4">
                            <h2 className="text-2xl font-bold">{release.version}</h2>
                            <p className="text-muted-foreground">{release.date}</p>
                        </div>
                        <ul className="mt-4 list-disc space-y-2 pl-5">
                            {release.notes.map(note => (
                                <li key={note.text}>
                                    <Badge variant={note.type === 'New' ? 'default' : note.type === 'Improved' ? 'secondary' : 'destructive'} className="mr-2 w-[70px] justify-center">{note.type}</Badge>
                                    <span>{note.text}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}


export default function ReleaseNotesPage() {
    return (
        <PageLayout>
            <ReleaseNotesPageContent />
        </PageLayout>
    )
}
