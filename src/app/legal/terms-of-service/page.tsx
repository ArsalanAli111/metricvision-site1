
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import PageLayout from '@/components/layout/page-layout';


function TermsOfServicePageContent() {
  return (
    <div className="bg-muted/40">
        <div className="container mx-auto max-w-screen-lg px-4 py-12 md:py-20">
            <Card className="rounded-2xl shadow-lg">
                <CardHeader className="p-8">
                    <CardTitle className="text-3xl font-bold">Terms of Service</CardTitle>
                    <p className="text-sm text-muted-foreground">Last updated: October 26, 2024</p>
                </CardHeader>
                <CardContent className="p-8">
                    <div className="prose max-w-none dark:prose-invert">
                        <p>
                            Please read these Terms of Service carefully before using the MetricVision LMS platform. Your access to and use of the Service is conditioned on your acceptance of and compliance with these Terms. These Terms apply to all visitors, users, and others who access or use the Service.
                        </p>
                        
                        <h2 className="text-xl font-semibold mt-6">1. Accounts</h2>
                        <p>
                            When you create an account with us, you must provide us information that is accurate, complete, and current at all times. Failure to do so constitutes a breach of the Terms, which may result in immediate termination of your account on our Service. You are responsible for safeguarding the password that you use to access the Service and for any activities or actions under your password.
                        </p>

                        <h2 className="text-xl font-semibold mt-6">2. Content</h2>
                        <p>
                            Our Service allows you to post, link, store, share and otherwise make available certain information, text, graphics, videos, or other material ("Content"). You are responsible for the Content that you post to the Service, including its legality, reliability, and appropriateness. By posting Content to the Service, you grant us the right and license to use, modify, publicly perform, publicly display, reproduce, and distribute such Content on and through the Service.
                        </p>

                        <h2 className="text-xl font-semibold mt-6">3. Prohibited Uses</h2>
                        <p>
                            You may use the Service only for lawful purposes. You may not use our Service: in any way that violates any applicable national or international law or regulation; for the purpose of exploiting, harming, or attempting to exploit or harm minors in any way; to transmit, or procure the sending of, any advertising or promotional material, including any "junk mail", "chain letter," "spam," or any other similar solicitation.
                        </p>

                        <h2 className="text-xl font-semibold mt-6">4. Payments and Refunds</h2>
                        <p>
                            We bill you through an online billing account for purchases of products and/or services. You agree to pay all charges at the prices then in effect for your purchases. All payments shall be in U.S. dollars. For details on refunds, please refer to our <a href="/legal/refund-policy" className="underline">Refund Policy</a>.
                        </p>
                        
                        <h2 className="text-xl font-semibold mt-6">5. Limitation of Liability</h2>
                        <p>
                            In no event shall MetricVision LMS, nor its directors, employees, partners, agents, suppliers, or affiliates, be liable for any indirect, incidental, special, consequential or punitive damages, including without limitation, loss of profits, data, use, goodwill, or other intangible losses, resulting from your access to or use of or inability to access or use the Service.
                        </p>

                        <h2 className="text-xl font-semibold mt-6">6. Changes to Terms</h2>
                        <p>
                            We reserve the right, at our sole discretion, to modify or replace these Terms at any time. If a revision is material we will try to provide at least 30 days' notice prior to any new terms taking effect. What constitutes a material change will be determined at our sole discretion.
                        </p>

                        <h2 className="text-xl font-semibold mt-6">7. Contact Us</h2>
                        <p>
                            If you have any questions about these Terms, please contact us at admin@metricvision.com.
                        </p>
                    </div>
                </CardContent>
            </Card>
        </div>
    </div>
  );
}


export default function TermsOfServicePage() {
    return (
        <PageLayout>
            <TermsOfServicePageContent />
        </PageLayout>
    )
}
