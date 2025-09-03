
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function TermsOfServicePage() {
  return (
    <div className="bg-muted/40">
        <div className="container mx-auto max-w-screen-lg px-4 py-12 md:py-20">
            <Card className="rounded-2xl shadow-lg">
                <CardHeader className="p-8">
                    <CardTitle className="text-3xl font-bold">Terms of Service</CardTitle>
                    <p className="text-sm text-muted-foreground">Last updated: {new Date().toLocaleDateString()}</p>
                </CardHeader>
                <CardContent className="p-8">
                    <div className="prose max-w-none dark:prose-invert">
                        <p>
                            Please read these Terms of Service carefully before using the LangLearn platform. Your access to and use of the Service is conditioned on your acceptance of and compliance with these Terms.
                        </p>
                        
                        <h2 className="text-xl font-semibold mt-6">1. Accounts</h2>
                        <p>
                            [Placeholder] This section should outline the requirements for creating an account, user responsibilities for maintaining account security, and conditions for account termination.
                        </p>

                        <h2 className="text-xl font-semibold mt-6">2. Content</h2>
                        <p>
                            [Placeholder] Describe the ownership of content. Explain the rights users grant to you when they post content, and your rights to remove content that violates your policies. Detail intellectual property rights for your own content.
                        </p>

                        <h2 className="text-xl font-semibold mt-6">3. Prohibited Uses</h2>
                        <p>
                            [Placeholder] List activities that are forbidden on the platform, such as illegal activities, harassment, distributing spam, and infringing on intellectual property rights.
                        </p>

                        <h2 className="text-xl font-semibold mt-6">4. Payments and Refunds</h2>
                        <p>
                            [Placeholder] Detail the terms for any purchases made on the platform, including subscriptions and one-time course purchases. Reference the <a href="/legal/refund-policy" className="underline">Refund Policy</a> for specific details on refunds.
                        </p>
                        
                        <h2 className="text-xl font-semibold mt-6">5. Limitation of Liability</h2>
                        <p>
                            [Placeholder] Include a disclaimer that limits your liability for any damages or losses arising from the use of your service. This is a standard legal clause.
                        </p>

                        <h2 className="text-xl font-semibold mt-6">6. Changes to Terms</h2>
                        <p>
                            [Placeholder] Reserve the right to modify these terms at any time. Explain how users will be notified of changes.
                        </p>

                        <h2 className="text-xl font-semibold mt-6">7. Contact Us</h2>
                        <p>
                            If you have any questions about these Terms, please contact us at [support@langlearn.com].
                        </p>
                    </div>
                </CardContent>
            </Card>
        </div>
    </div>
  );
}
