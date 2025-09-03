
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function PrivacyPolicyPage() {
  return (
    <div className="bg-muted/40">
        <div className="container mx-auto max-w-screen-lg px-4 py-12 md:py-20">
            <Card className="rounded-2xl shadow-lg">
                <CardHeader className="p-8">
                    <CardTitle className="text-3xl font-bold">Privacy Policy</CardTitle>
                    <p className="text-sm text-muted-foreground">Last updated: {new Date().toLocaleDateString()}</p>
                </CardHeader>
                <CardContent className="p-8">
                    <div className="prose max-w-none dark:prose-invert">
                        <p>
                            Welcome to LangLearn. We are committed to protecting your personal information and your right to privacy. If you have any questions or concerns about our policy, or our practices with regards to your personal information, please contact us.
                        </p>
                        
                        <h2 className="text-xl font-semibold mt-6">1. Information We Collect</h2>
                        <p>
                            [Placeholder] This section should detail the types of personal information you collect from users, such as name, email address, payment information, and usage data. Specify whether the collection is automatic or user-provided.
                        </p>

                        <h2 className="text-xl font-semibold mt-6">2. How We Use Your Information</h2>
                        <p>
                            [Placeholder] Describe the purposes for which the collected information is used. Examples include: to create and manage accounts, to process transactions, to send administrative information, to personalize user experience, and for marketing communications.
                        </p>

                        <h2 className="text-xl font-semibold mt-6">3. Will Your Information Be Shared With Anyone?</h2>
                        <p>
                            [Placeholder] Explain your information sharing practices. Detail if and how you share data with third-party vendors, service providers, instructors, or business partners. Include information about legal obligations to share data.
                        </p>

                        <h2 className="text-xl font-semibold mt-6">4. How We Keep Your Information Safe</h2>
                        <p>
                            [Placeholder] Outline the security measures you have in place to protect user data. This can include technical measures like encryption and secure servers, as well as organizational measures like internal access controls.
                        </p>
                        
                        <h2 className="text-xl font-semibold mt-6">5. Your Privacy Rights</h2>
                        <p>
                            [Placeholder] Inform users of their rights regarding their personal data, such as the right to access, correct, or delete their information. Provide instructions on how they can exercise these rights.
                        </p>

                        <h2 className="text-xl font-semibold mt-6">6. Policy Updates</h2>
                        <p>
                            [Placeholder] State that the privacy policy may be updated from time to time and explain how users will be notified of any changes.
                        </p>

                        <h2 className="text-xl font-semibold mt-6">7. Contact Us</h2>
                        <p>
                            If you have questions or comments about this policy, you may email us at [support@langlearn.com].
                        </p>
                    </div>
                </CardContent>
            </Card>
        </div>
    </div>
  );
}
