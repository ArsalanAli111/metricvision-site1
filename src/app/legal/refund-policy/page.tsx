
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function RefundPolicyPage() {
  return (
    <div className="bg-muted/40">
        <div className="container mx-auto max-w-screen-lg px-4 py-12 md:py-20">
            <Card className="rounded-2xl shadow-lg">
                <CardHeader className="p-8">
                    <CardTitle className="text-3xl font-bold">Refund Policy</CardTitle>
                    <p className="text-sm text-muted-foreground">Last updated: {new Date().toLocaleDateString()}</p>
                </CardHeader>
                <CardContent className="p-8">
                    <div className="prose max-w-none dark:prose-invert">
                        <p>
                            We want you to be satisfied with your purchases on LangLearn. This policy outlines the conditions under which refunds will be granted.
                        </p>
                        
                        <h2 className="text-xl font-semibold mt-6">1. Course Purchases</h2>
                        <p>
                            [Placeholder] Detail your refund policy for one-time course purchases. A common policy is a 14-day or 30-day money-back guarantee, provided a certain percentage of the course has not been consumed.
                        </p>

                        <h2 className="text-xl font-semibold mt-6">2. Subscription Plans</h2>
                        <p>
                            [Placeholder] Explain how refunds work for recurring subscription plans. Typically, subscriptions are non-refundable, but you can cancel future payments. Specify any exceptions.
                        </p>

                        <h2 className="text-xl font-semibold mt-6">3. How to Request a Refund</h2>
                        <p>
                            [Placeholder] Provide clear, step-by-step instructions for users on how to request a refund. This should include contacting customer support through a specific email or support form and what information they need to provide.
                        </p>

                        <h2 className="text-xl font-semibold mt-6">4. Processing Time</h2>
                        <p>
                            [Placeholder] Inform users how long it typically takes to process a refund request and for the funds to appear in their account.
                        </p>
                        
                        <h2 className="text-xl font-semibold mt-6">5. Policy Exceptions</h2>
                        <p>
                            [Placeholder] List any situations where a refund will not be granted, such as cases of fraud, abuse of the refund policy, or after a certain amount of course content has been accessed.
                        </p>
                        
                        <h2 className="text-xl font-semibold mt-6">Contact Us</h2>
                        <p>
                            For any questions about our Refund Policy, please contact us at [support@langlearn.com].
                        </p>
                    </div>
                </CardContent>
            </Card>
        </div>
    </div>
  );
}
