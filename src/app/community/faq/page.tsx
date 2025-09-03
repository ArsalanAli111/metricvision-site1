
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import PageLayout from '@/components/layout/page-layout';


function FaqPageContent() {
    const faqs = [
        {
            question: "What is MetricVision LMS?",
            answer: "MetricVision LMS is an AI-powered learning management and analytics platform that helps educational institutions track student progress, visualize data, and gain actionable insights to improve learning outcomes."
        },
        {
            question: "What data sources can I connect?",
            answer: "MetricVision LMS supports a wide range of data sources, including popular Student Information Systems (SIS), learning tools, SQL databases, and custom data uploads via CSV or our API."
        },
        {
            question: "Is there a free trial available?",
            answer: "Yes, we offer a 14-day free trial with full access to all features. No credit card is required to get started. You can sign up from our homepage."
        },
        {
            question: "How does the AI insights feature work?",
            answer: "Our AI engine analyzes student and course data for trends, anomalies, and correlations that may not be immediately obvious. It can provide forecasts, identify at-risk students, and send smart alerts when important metrics change unexpectedly."
        },
         {
            question: "Can I export dashboards and reports?",
            answer: "Absolutely. You can export your dashboards and reports to various formats, including PDF and CSV. You can also schedule regular email reports to be sent to administrators and instructors."
        }
    ]

  return (
    <div className="bg-muted/40">
      <div className="container mx-auto max-w-screen-lg px-4 py-12 md:py-20">
        <Card className="rounded-2xl shadow-lg">
          <CardHeader className="p-8 text-center">
            <h1 className="text-4xl font-bold tracking-tight md:text-5xl">Frequently Asked Questions</h1>
            <p className="mt-4 text-lg text-muted-foreground">
              Find answers to common questions about MetricVision LMS.
            </p>
          </CardHeader>
          <CardContent className="p-8">
            <Accordion type="single" collapsible className="w-full">
              {faqs.map((faq, index) => (
                <AccordionItem value={`item-${index}`} key={index}>
                    <AccordionTrigger className="text-left font-semibold">{faq.question}</AccordionTrigger>
                    <AccordionContent>
                        {faq.answer}
                    </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}


export default function FaqPage() {
    return (
        <PageLayout>
            <FaqPageContent />
        </PageLayout>
    )
}
