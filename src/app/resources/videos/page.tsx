
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { PlayCircle } from 'lucide-react';
import Image from 'next/image';
import PageLayout from '@/components/layout/page-layout';


function VideosPageContent() {
    const videos = [
        { title: 'Getting Started with MetricVision LMS', duration: '5:42', image: 'https://picsum.photos/seed/video1/600/400', imageHint: 'dashboard tutorial' },
        { title: 'Connecting Your First Data Source', duration: '7:15', image: 'https://picsum.photos/seed/video2/600/400', imageHint: 'data connection' },
        { title: 'Creating Interactive Charts', duration: '10:30', image: 'https://picsum.photos/seed/video3/600/400', imageHint: 'chart design' },
        { title: 'Using AI to Forecast Sales', duration: '8:55', image: 'https://picsum.photos/seed/video4/600/400', imageHint: 'ai technology' },
    ];
  return (
    <div className="bg-muted/40">
      <div className="container mx-auto max-w-screen-lg px-4 py-12 md:py-20">
        <Card className="rounded-2xl shadow-lg">
          <CardHeader className="p-8 text-center">
            <h1 className="text-4xl font-bold tracking-tight md:text-5xl">Video Tutorials</h1>
            <p className="mt-4 text-lg text-muted-foreground">
              Watch and learn how to get the most out of MetricVision LMS.
            </p>
          </CardHeader>
          <CardContent className="p-8">
            <div className="grid sm:grid-cols-2 gap-8">
                {videos.map(video => (
                    <div key={video.title} className="group cursor-pointer">
                        <div className="relative overflow-hidden rounded-lg">
                            <Image src={video.image} alt={video.title} width={600} height={400} className="w-full transition-transform group-hover:scale-105" data-ai-hint={video.imageHint} />
                            <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                                <PlayCircle className="h-16 w-16 text-white/80 group-hover:text-white transition-colors" />
                            </div>
                        </div>
                        <h3 className="text-lg font-semibold mt-4">{video.title}</h3>
                        <p className="text-sm text-muted-foreground">{video.duration}</p>
                    </div>
                ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}


export default function VideosPage() {
    return (
        <PageLayout>
            <VideosPageContent />
        </PageLayout>
    )
}
