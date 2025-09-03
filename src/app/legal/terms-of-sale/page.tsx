
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function TermsOfSalePage() {
  return (
    <div className="bg-muted/40">
        <div className="container mx-auto max-w-screen-lg px-4 py-12 md:py-20">
            <Card className="rounded-2xl shadow-lg">
                <CardHeader className="p-8">
                    <CardTitle className="text-3xl font-bold">General Terms Of Sale</CardTitle>
                    <p className="text-sm text-muted-foreground">Last updated: {new Date().toLocaleDateString()}</p>
                </CardHeader>
                <CardContent className="p-8">
                    <div className="prose max-w-none dark:prose-invert">
                        <p>
                           These General Terms of Sale govern the purchase of services and subscriptions from MetricVision. By making a purchase, you agree to be bound by these terms.
                        </p>
                        
                        <h2 className="text-xl font-semibold mt-6">1. Services and Subscriptions</h2>
                        <p>
                            [Placeholder] Detail the different types of services and subscription plans available for purchase. Specify the scope, duration, and features included in each.
                        </p>

                        <h2 className="text-xl font-semibold mt-6">2. Pricing and Payment</h2>
                        <p>
                            [Placeholder] All prices are listed in USD unless otherwise stated. We accept payment via credit card and other methods as listed on the checkout page. Subscriptions will be billed on a recurring basis (monthly or annually) until cancelled.
                        </p>

                        <h2 className="text-xl font-semibold mt-6">3. Cancellation and Refunds</h2>
                        <p>
                            [Placeholder] You may cancel your subscription at any time through your account settings. For information on eligibility for refunds, please refer to our dedicated <a href="/legal/refund-policy">Refund Policy</a>.
                        </p>

                        <h2 className="text-xl font-semibold mt-6">4. Taxes</h2>
                        <p>
                            [Placeholder] All fees are exclusive of any applicable taxes, levies, or duties imposed by taxing authorities, and you shall be responsible for payment of all such taxes, levies, or duties.
                        </p>
                    </div>
                </CardContent>
            </Card>
        </div>
    </div>
  );
}
