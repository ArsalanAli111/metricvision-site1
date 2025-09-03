
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import PageLayout from '@/components/layout/page-layout';


function TermsOfSalePageContent() {
  return (
    <div className="bg-muted/40">
        <div className="container mx-auto max-w-screen-lg px-4 py-12 md:py-20">
            <Card className="rounded-2xl shadow-lg">
                <CardHeader className="p-8">
                    <CardTitle className="text-3xl font-bold">General Terms Of Sale</CardTitle>
                    <p className="text-sm text-muted-foreground">Last updated: October 26, 2024</p>
                </CardHeader>
                <CardContent className="p-8">
                    <div className="prose max-w-none dark:prose-invert">
                        <p>
                           These General Terms of Sale govern the purchase of services and subscriptions from MetricVision LMS. By making a purchase, you agree to be bound by these terms.
                        </p>
                        
                        <h2 className="text-xl font-semibold mt-6">1. Services and Subscriptions</h2>
                        <p>
                            MetricVision LMS offers various digital products, including individual course access and recurring subscription plans. The specific scope, duration, and features of each service are detailed on the respective course or subscription page at the time of purchase.
                        </p>

                        <h2 className="text-xl font-semibold mt-6">2. Pricing and Payment</h2>
                        <p>
                            All prices are listed in USD unless otherwise stated. We accept payment via credit card and other methods as listed on the checkout page. By providing a payment method, you represent and warrant that you are authorized to use the designated payment method. Subscriptions will be billed on a recurring basis (e.g., monthly or annually) until cancelled.
                        </p>

                        <h2 className="text-xl font-semibold mt-6">3. Cancellation and Refunds</h2>
                        <p>
                            You may cancel your subscription at any time through your account settings to prevent future charges. For information on eligibility for refunds on past purchases, please refer to our dedicated <a href="/legal/refund-policy">Refund Policy</a>.
                        </p>

                        <h2 className="text-xl font-semibold mt-6">4. Taxes</h2>
                        <p>
                            All fees are exclusive of any applicable taxes, levies, or duties imposed by taxing authorities. You are responsible for the payment of all such taxes, levies, or duties, excluding only United States (federal or state) taxes based solely on MetricVision LMS's income.
                        </p>
                    </div>
                </CardContent>
            </Card>
        </div>
    </div>
  );
}


export default function TermsOfSalePage() {
    return (
        <PageLayout>
            <TermsOfSalePageContent />
        </PageLayout>
    )
}
