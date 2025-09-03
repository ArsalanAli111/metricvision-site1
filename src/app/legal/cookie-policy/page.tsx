
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function CookiePolicyPage() {
  return (
    <div className="bg-muted/40">
        <div className="container mx-auto max-w-screen-lg px-4 py-12 md:py-20">
            <Card className="rounded-2xl shadow-lg">
                <CardHeader className="p-8">
                    <CardTitle className="text-3xl font-bold">Cookie Policy</CardTitle>
                    <p className="text-sm text-muted-foreground">Last updated: {new Date().toLocaleDateString()}</p>
                </CardHeader>
                <CardContent className="p-8">
                    <div className="prose max-w-none dark:prose-invert">
                        <p>
                           This Cookie Policy explains what cookies are and how we use them on LangLearn. You should read this policy so you can understand what type of cookies we use, the information we collect using cookies, and how that information is used.
                        </p>
                        
                        <h2 className="text-xl font-semibold mt-6">1. What Are Cookies?</h2>
                        <p>
                            [Placeholder] Provide a simple definition of cookies. Explain that they are small text files stored on a user’s device to hold data specific to a particular client and website.
                        </p>

                        <h2 className="text-xl font-semibold mt-6">2. How We Use Cookies</h2>
                        <p>
                            [Placeholder] Detail the different types of cookies you use and their purposes. Common categories include:
                        </p>
                        <ul>
                            <li><strong>Essential Cookies:</strong> Necessary for the website to function, such as for authentication and security.</li>
                            <li><strong>Performance and Analytics Cookies:</strong> Used to collect data on how users interact with the site to improve performance.</li>
                            <li><strong>Functionality Cookies:</strong> Remember user preferences and choices to provide a more personalized experience.</li>
                            <li><strong>Advertising Cookies:</strong> Used to deliver relevant ads to users.</li>
                        </ul>

                        <h2 className="text-xl font-semibold mt-6">3. Your Choices Regarding Cookies</h2>
                        <p>
                            [Placeholder] Explain how users can manage their cookie preferences. Provide information on how to accept, reject, or delete cookies through their browser settings. Note that disabling essential cookies may impact site functionality.
                        </p>

                        <h2 className="text-xl font-semibold mt-6">4. Contact Us</h2>
                        <p>
                            If you have any questions about our use of cookies, you can contact us at [support@langlearn.com].
                        </p>
                    </div>
                </CardContent>
            </Card>
        </div>
    </div>
  );
}
