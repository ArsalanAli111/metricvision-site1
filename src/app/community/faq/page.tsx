
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"


export default function FaqPage() {
    const faqs = [
        {
            question: "What is MetricVision?",
            answer: "MetricVision is an AI-powered business intelligence platform that helps you track KPIs, visualize data, and gain actionable insights from your business operations."
        },
        {
            question: "What data sources can I connect?",
            answer: "MetricVision supports a wide range of data sources, including SQL databases (like PostgreSQL, MySQL), NoSQL databases, cloud storage (like Google Cloud Storage, AWS S3), and popular third-party applications (like Salesforce, Google Analytics, etc.)."
        },
        {
            question: "Is there a free trial available?",
            answer: "Yes, we offer a 14-day free trial with full access to all features. No credit card is required to get started. You can sign up from our homepage."
        },
        {
            question: "How does the AI insights feature work?",
            answer: "Our AI engine analyzes your data for trends, anomalies, and correlations that may not be immediately obvious. It can provide forecasts, identify key drivers of performance, and send smart alerts when important metrics change unexpectedly."
        },
         {
            question: "Can I export my dashboards and reports?",
            answer: "Absolutely. You can export your dashboards and reports to various formats, including PDF and CSV. You can also schedule regular email reports to be sent to stakeholders."
        }
    ]

  return (
    <div className="bg-muted/40">
      <div className="container mx-auto max-w-screen-lg px-4 py-12 md:py-20">
        <Card className="rounded-2xl shadow-lg">
          <CardHeader className="p-8 text-center">
            <h1 className="text-4xl font-bold tracking-tight md:text-5xl">Frequently Asked Questions</h1>
            <p className="mt-4 text-lg text-muted-foreground">
              Find answers to common questions about MetricVision.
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
