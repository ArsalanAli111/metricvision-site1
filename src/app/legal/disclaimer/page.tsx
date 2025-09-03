
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import PageLayout from '@/components/layout/page-layout';


function DisclaimerPageContent() {
  return (
    <div className="bg-muted/40">
        <div className="container mx-auto max-w-screen-lg px-4 py-12 md:py-20">
            <Card className="rounded-2xl shadow-lg">
                <CardHeader className="p-8">
                    <CardTitle className="text-3xl font-bold">Disclaimer</CardTitle>
                    <p className="text-sm text-muted-foreground">Last updated: October 26, 2024</p>
                </CardHeader>
                <CardContent className="p-8">
                    <div className="prose max-w-none dark:prose-invert">
                        <p>
                           The information provided by MetricVision LMS ("we," "us," or "our") on our website and platform is for general informational purposes only. All information on the site is provided in good faith, however, we make no representation or warranty of any kind, express or implied, regarding the accuracy, adequacy, validity, reliability, availability, or completeness of any information on the site.
                        </p>
                        
                        <h2 className="text-xl font-semibold mt-6">1. Professional Disclaimer</h2>
                        <p>
                           The site cannot and does not contain educational or financial advice. The information is provided for general informational and educational purposes only and is not a substitute for professional advice. Accordingly, before taking any actions based upon such information, we encourage you to consult with the appropriate professionals. The use or reliance of any information contained on this site is solely at your own risk.
                        </p>

                        <h2 className="text-xl font-semibold mt-6">2. External Links Disclaimer</h2>
                        <p>
                           The site may contain (or you may be sent through the site) links to other websites or content belonging to or originating from third parties or links to websites and features in banners or other advertising. Such external links are not investigated, monitored, or checked for accuracy, adequacy, validity, reliability, availability, or completeness by us. We do not warrant, endorse, guarantee, or assume responsibility for the accuracy or reliability of any information offered by third-party websites linked through the site.
                        </p>

                        <h2 className="text-xl font-semibold mt-6">3. Errors and Omissions Disclaimer</h2>
                        <p>
                           While we have made every attempt to ensure that the information contained in this site has been obtained from reliable sources, MetricVision LMS is not responsible for any errors or omissions or for the results obtained from the use of this information.
                        </p>
                    </div>
                </CardContent>
            </Card>
        </div>
    </div>
  );
}


export default function DisclaimerPage() {
    return (
        <PageLayout>
            <DisclaimerPageContent />
        </PageLayout>
    )
}
