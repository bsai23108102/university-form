import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { ArrowRight, CheckCircle, FileText, Gauge, Bot } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function LandingPage() {
  const heroImage = PlaceHolderImages.find(p => p.id === 'hero-image');

  const features = [
    {
      icon: <FileText className="h-8 w-8 text-primary" />,
      title: "Streamlined Application",
      description: "Our intuitive multi-step form makes applying easier than ever."
    },
    {
      icon: <CheckCircle className="h-8 w-8 text-primary" />,
      title: "Real-Time Tracking",
      description: "Stay updated on your application status from submission to decision."
    },
    {
      icon: <Bot className="h-8 w-8 text-primary" />,
      title: "AI-Powered Assistance",
      description: "Get instant answers to your questions with our intelligent chatbot."
    },
    {
      icon: <Gauge className="h-8 w-8 text-primary" />,
      title: "Admin Dashboard",
      description: "Efficiently manage applications and staff through a powerful interface."
    }
  ]

  return (
    <div className="flex flex-col">
      <section className="relative w-full overflow-hidden bg-primary/5 py-20 md:py-32">
        <div className="container mx-auto grid grid-cols-1 items-center gap-12 px-4 md:grid-cols-2 md:px-6">
          <div className="space-y-6 text-center md:text-left">
            <h1 className="font-headline text-4xl font-bold tracking-tight text-primary md:text-5xl lg:text-6xl">
              Your Future Awaits at Purple Gate
            </h1>
            <p className="text-lg text-muted-foreground md:text-xl">
              A seamless, modern, and transparent admissions experience designed for aspiring students like you.
            </p>
            <div className="flex flex-col gap-4 sm:flex-row sm:justify-center md:justify-start">
              <Button asChild size="lg">
                <Link href="/apply">
                  Apply Now <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link href="/track-application">Track Your Application</Link>
              </Button>
            </div>
          </div>
          <div className="relative h-64 w-full md:h-auto md:w-full">
            {heroImage && (
              <Image
                src={heroImage.imageUrl}
                alt={heroImage.description}
                data-ai-hint={heroImage.imageHint}
                fill
                className="rounded-lg object-cover shadow-soft-purple"
                priority
              />
            )}
          </div>
        </div>
      </section>

      <section className="w-full bg-background py-20 md:py-24">
        <div className="container mx-auto px-4 md:px-6">
          <div className="mb-12 text-center">
            <h2 className="font-headline text-3xl font-bold text-foreground">Why Choose Purple Gate?</h2>
            <p className="mt-2 text-muted-foreground">Everything you need for a smooth admissions journey.</p>
          </div>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
            {features.map((feature) => (
              <Card key={feature.title} className="transform-gpu transition-transform duration-300 hover:-translate-y-2 hover:shadow-soft-purple">
                <CardHeader className="items-center text-center">
                  <div className="mb-4 rounded-full bg-primary/10 p-4">
                    {feature.icon}
                  </div>
                  <CardTitle className="font-headline">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-center">{feature.description}</CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="w-full bg-primary/5 py-20 md:py-24">
        <div className="container mx-auto px-4 md:px-6">
          <Card className="mx-auto max-w-4xl text-center shadow-soft-purple">
            <CardHeader>
              <CardTitle className="font-headline text-3xl text-primary">Ready to Begin Your Journey?</CardTitle>
              <CardDescription>
                Take the first step towards your future. Our admissions team is excited to review your application.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button asChild size="lg">
                <Link href="/apply">
                  Start Your Application Today <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}
