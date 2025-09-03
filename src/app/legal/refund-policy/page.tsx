
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import PageLayout from '@/components/layout/page-layout';


function RefundPolicyPageContent() {
  return (
    <div className="bg-muted/40">
        <div className="container mx-auto max-w-screen-lg px-4 py-12 md:py-20">
            <Card className="rounded-2xl shadow-lg">
                <CardHeader className="p-8">
                    <CardTitle className="text-3xl font-bold">Refund Policy</CardTitle>
                    <p className="text-sm text-muted-foreground">Last updated: October 26, 2024</p>
                </CardHeader>
                <CardContent className="p-8">
                    <div className="prose max-w-none dark:prose-invert">
                        <p>
                            We want you to be satisfied with your purchases on MetricVision LMS. This policy outlines the conditions under which refunds will be granted for our digital courses and subscriptions.
                        </p>
                        
                        <h2 className="text-xl font-semibold mt-6">1. Course Purchases</h2>
                        <p>
                            For individual course purchases, we offer a 14-day money-back guarantee. If you are not satisfied with the course, you can request a full refund within 14 days of your purchase date, provided you have not consumed more than 25% of the course content. Refund requests beyond this period or consumption level will be evaluated on a case-by-case basis.
                        </p>

                        <h2 className="text-xl font-semibold mt-6">2. Subscription Plans</h2>
                        <p>
                            For recurring subscription plans (e.g., monthly or annual access), payments are non-refundable, and we do not provide refunds or credits for partially used periods. You can, however, cancel your subscription at any time from your account settings. Your access will continue until the end of your current billing cycle, and you will not be charged again.
                        </p>

                        <h2 className="text-xl font-semibold mt-6">3. How to Request a Refund</h2>
                        <p>
                            To request a refund for an eligible course purchase, please contact our support team at admin@metricvision.com within the 14-day window. Please include your order number and the reason for your request. Our team will review your request and process it accordingly.
                        </p>

                        <h2 className="text-xl font-semibold mt-6">4. Processing Time</h2>
                        <p>
                            Once a refund is approved, it is processed within 5-7 business days. The funds will be returned to your original payment method. Please note that it may take additional time for your financial institution to reflect the transaction.
                        </p>
                        
                        <h2 className="text-xl font-semibold mt-6">5. Policy Exceptions</h2>
                        <p>
                            We reserve the right to refuse a refund if we detect abuse of our refund policy, such as repeated refunds for different courses, or if there is evidence of fraud.
                        </p>
                        
                        <h2 className="text-xl font-semibold mt-6">Contact Us</h2>
                        <p>
                            For any questions about our Refund Policy, please contact us at admin@metricvision.com.
                        </p>
                    </div>
                </CardContent>
            </Card>
        </div>
    </div>
  );
}


export default function RefundPolicyPage() {
    return (
        <PageLayout>
            <RefundPolicyPageContent />
        </PageLayout>
    )
}
