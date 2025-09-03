
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import PageLayout from '@/components/layout/page-layout';


function PrivacyPolicyPageContent() {
  return (
    <div className="bg-muted/40">
        <div className="container mx-auto max-w-screen-lg px-4 py-12 md:py-20">
            <Card className="rounded-2xl shadow-lg">
                <CardHeader className="p-8">
                    <CardTitle className="text-3xl font-bold">Privacy Policy</CardTitle>
                    <p className="text-sm text-muted-foreground">Last updated: October 26, 2024</p>
                </CardHeader>
                <CardContent className="p-8">
                    <div className="prose max-w-none dark:prose-invert">
                        <p>
                            Welcome to MetricVision LMS. We are committed to protecting your personal information and your right to privacy. If you have any questions or concerns about our policy, or our practices with regards to your personal information, please contact us at admin@metricvision.com.
                        </p>
                        
                        <h2 className="text-xl font-semibold mt-6">1. Information We Collect</h2>
                        <p>
                            We collect personal information that you voluntarily provide to us when you register on the platform, express an interest in obtaining information about us or our products and services, when you participate in activities on the platform or otherwise when you contact us. The personal information that we collect depends on the context of your interactions with us and the platform, the choices you make and the products and features you use. This may include your name, email address, payment information, and usage data.
                        </p>

                        <h2 className="text-xl font-semibold mt-6">2. How We Use Your Information</h2>
                        <p>
                            We use personal information collected via our platform for a variety of business purposes described below. We process your personal information for these purposes in reliance on our legitimate business interests, in order to enter into or perform a contract with you, with your consent, and/or for compliance with our legal obligations. These purposes include: to create and manage accounts, to process transactions, to send administrative information, to personalize user experience, and for marketing communications.
                        </p>

                        <h2 className="text-xl font-semibold mt-6">3. Will Your Information Be Shared With Anyone?</h2>
                        <p>
                            We only share information with your consent, to comply with laws, to provide you with services, to protect your rights, or to fulfill business obligations. We may share data with third-party vendors, service providers, contractors or agents who perform services for us or on our behalf and require access to such information to do that work.
                        </p>

                        <h2 className="text-xl font-semibold mt-6">4. How We Keep Your Information Safe</h2>
                        <p>
                            We have implemented appropriate technical and organizational security measures designed to protect the security of any personal information we process. This includes using encryption, secure servers, and internal access controls. However, despite our safeguards and efforts to secure your information, no electronic transmission over the Internet or information storage technology can be guaranteed to be 100% secure.
                        </p>
                        
                        <h2 className="text-xl font-semibold mt-6">5. Your Privacy Rights</h2>
                        <p>
                            In some regions (like the EEA and UK), you have certain rights under applicable data protection laws. These may include the right (i) to request access and obtain a copy of your personal information, (ii) to request rectification or erasure; (iii) to restrict the processing of your personal information; and (iv) if applicable, to data portability. You can exercise these rights by contacting us.
                        </p>

                        <h2 className="text-xl font-semibold mt-6">6. Policy Updates</h2>
                        <p>
                            We may update this privacy policy from time to time. The updated version will be indicated by an updated "Last updated" date and the updated version will be effective as soon as it is accessible. We encourage you to review this privacy policy frequently to be informed of how we are protecting your information.
                        </p>

                        <h2 className="text-xl font-semibold mt-6">7. Contact Us</h2>
                        <p>
                            If you have questions or comments about this policy, you may email us at admin@metricvision.com.
                        </p>
                    </div>
                </CardContent>
            </Card>
        </div>
    </div>
  );
}


export default function PrivacyPolicyPage() {
    return (
        <PageLayout>
            <PrivacyPolicyPageContent />
        </PageLayout>
    )
}
