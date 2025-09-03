
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import PageLayout from '@/components/layout/page-layout';


function CookiePolicyPageContent() {
  return (
    <div className="bg-muted/40">
        <div className="container mx-auto max-w-screen-lg px-4 py-12 md:py-20">
            <Card className="rounded-2xl shadow-lg">
                <CardHeader className="p-8">
                    <CardTitle className="text-3xl font-bold">Cookie Policy</CardTitle>
                    <p className="text-sm text-muted-foreground">Last updated: October 26, 2024</p>
                </CardHeader>
                <CardContent className="p-8">
                    <div className="prose max-w-none dark:prose-invert">
                        <p>
                           This Cookie Policy explains what cookies are and how we use them on MetricVision LMS. You should read this policy so you can understand what type of cookies we use, the information we collect using cookies, and how that information is used.
                        </p>
                        
                        <h2 className="text-xl font-semibold mt-6">1. What Are Cookies?</h2>
                        <p>
                            Cookies are small text files placed on your device (computer, tablet, smartphone) when you visit our website. They are widely used to make websites work, or work more efficiently, as well as to provide information to the owners of the site. Cookies do not typically contain any information that personally identifies a user, but personal information that we store about you may be linked to the information stored in and obtained from cookies.
                        </p>

                        <h2 className="text-xl font-semibold mt-6">2. How We Use Cookies</h2>
                        <p>
                            We use cookies for several purposes, which can be categorized as follows:
                        </p>
                        <ul>
                            <li><strong>Essential Cookies:</strong> These cookies are necessary for the website to function and cannot be switched off in our systems. They are usually only set in response to actions made by you which amount to a request for services, such as setting your privacy preferences, logging in, or filling in forms.</li>
                            <li><strong>Performance and Analytics Cookies:</strong> These cookies allow us to count visits and traffic sources so we can measure and improve the performance of our site. They help us to know which pages are the most and least popular and see how visitors move around the site.</li>
                            <li><strong>Functionality Cookies:</strong> These cookies enable the website to provide enhanced functionality and personalization. They may be set by us or by third-party providers whose services we have added to our pages.</li>
                        </ul>

                        <h2 className="text-xl font-semibold mt-6">3. Your Choices Regarding Cookies</h2>
                        <p>
                            You have the right to decide whether to accept or reject cookies. You can exercise your cookie rights by setting your preferences in your web browser. Most browsers allow you to refuse to accept cookies and to delete cookies. The methods for doing so vary from browser to browser, and from version to version. Please note that blocking all cookies will have a negative impact upon the usability of many websites, including ours. If you block cookies, you will not be able to use all the features on our website.
                        </p>

                        <h2 className="text-xl font-semibold mt-6">4. Contact Us</h2>
                        <p>
                            If you have any questions about our use of cookies, you can contact us at admin@metricvision.com.
                        </p>
                    </div>
                </CardContent>
            </Card>
        </div>
    </div>
  );
}


export default function CookiePolicyPage() {
    return (
        <PageLayout>
            <CookiePolicyPageContent />
        </PageLayout>
    )
}
