
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import Image from 'next/image';

export default function AboutUsPage() {
  return (
    <div className="bg-muted/40">
      <div className="container mx-auto max-w-screen-lg px-4 py-12 md:py-20">
        <Card className="rounded-2xl shadow-lg">
          <CardHeader className="p-8 text-center">
            <h1 className="text-4xl font-bold tracking-tight md:text-5xl">About LangLearn</h1>
            <p className="mt-4 text-lg text-muted-foreground">
              Our mission is to make language education accessible, engaging, and effective for everyone.
            </p>
          </CardHeader>
          <CardContent className="p-8">
            <div className="prose prose-lg max-w-none dark:prose-invert">
              <p>
                Welcome to LangLearn, a place where curiosity meets culture and communication. Founded in 2024, our platform was born from a simple yet powerful idea: that anyone, anywhere, should have the tools to unlock a new world through language.
              </p>
              <p>
                We believe that learning a language is more than just memorizing vocabulary and grammar rules; it’s about connecting with people, understanding different perspectives, and discovering new ways to express yourself. That’s why we’ve built a platform that combines cutting-edge technology with the irreplaceable guidance of expert instructors.
              </p>
              
              <div className="my-8 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                <div>
                    <h2 className="text-2xl font-semibold">Our Vision</h2>
                    <p>
                        Our vision is to create a global community of learners and teachers, breaking down barriers and fostering understanding. We empower students with personalized learning paths and provide instructors with the best tools to share their passion and expertise.
                    </p>
                </div>
                <Image src="https://picsum.photos/seed/team/600/400" alt="Our Team" width={600} height={400} className="rounded-xl shadow-md" data-ai-hint="diverse team working" />
              </div>
              
              <h2 className="text-2xl font-semibold">Why Choose Us?</h2>
              <ul>
                <li><strong>Expert-Led Courses:</strong> Learn from certified professionals who are passionate about teaching.</li>
                <li><strong>Interactive Platform:</strong> Engage with video lessons, quizzes, and real-time feedback.</li>
                <li><strong>Flexible Learning:</strong> Study at your own pace, on your own schedule, from anywhere in the world.</li>
                <li><strong>Vibrant Community:</strong> Connect with fellow learners and practice your skills in a supportive environment.</li>
              </ul>
              <p>
                Thank you for being part of our journey. Let&apos;s start learning together!
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
