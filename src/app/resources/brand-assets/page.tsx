
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Logo } from '@/components/icons';
import { Download } from 'lucide-react';
import PageLayout from '@/components/layout/page-layout';


function BrandAssetsPageContent() {
  return (
    <div className="bg-muted/40">
      <div className="container mx-auto max-w-screen-lg px-4 py-12 md:py-20">
        <Card className="rounded-2xl shadow-lg">
          <CardHeader className="p-8 text-center">
            <h1 className="text-4xl font-bold tracking-tight md:text-5xl">Brand Assets</h1>
            <p className="mt-4 text-lg text-muted-foreground">
              Guidelines and assets for using the MetricVision LMS brand.
            </p>
          </CardHeader>
          <CardContent className="p-8">
            <div className="grid md:grid-cols-2 gap-8">
                <div>
                    <h2 className="text-2xl font-semibold border-b pb-2 mb-4">Our Logo</h2>
                    <div className="flex items-center gap-8">
                        <Logo className="h-24 w-24 text-primary" />
                        <div className="space-y-4">
                            <Button><Download className="mr-2 h-4 w-4" /> SVG</Button>
                            <Button><Download className="mr-2 h-4 w-4" /> PNG</Button>
                        </div>
                    </div>
                </div>
                 <div>
                    <h2 className="text-2xl font-semibold border-b pb-2 mb-4">Colors</h2>
                    <div className="flex gap-4">
                        <div className="text-center"><div className="w-16 h-16 rounded-lg bg-primary border"></div><p className="text-xs mt-1">Primary</p></div>
                        <div className="text-center"><div className="w-16 h-16 rounded-lg bg-accent border"></div><p className="text-xs mt-1">Accent</p></div>
                        <div className="text-center"><div className="w-16 h-16 rounded-lg bg-foreground border"></div><p className="text-xs mt-1">Foreground</p></div>
                        <div className="text-center"><div className="w-16 h-16 rounded-lg bg-background border"></div><p className="text-xs mt-1">Background</p></div>
                    </div>
                </div>
            </div>
            <div className="mt-12">
                <h2 className="text-2xl font-semibold border-b pb-2 mb-4">Usage Guidelines</h2>
                <ul className="list-disc pl-5 space-y-2 text-muted-foreground">
                    <li>Please do not alter, rotate, or change the colors of our logo.</li>
                    <li>Ensure there is sufficient clear space around the logo.</li>
                    <li>Use the primary blue color for all main calls to action and branding moments.</li>
                </ul>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}


export default function BrandAssetsPage() {
    return (
        <PageLayout>
            <BrandAssetsPageContent />
        </PageLayout>
    )
}
