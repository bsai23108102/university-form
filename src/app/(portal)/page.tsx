import { ApplicationForm } from "@/components/application-form";

export default function LandingPage() {
  return (
    <div className="container mx-auto max-w-4xl px-4 py-12 md:px-6 md:py-16">
      <div className="space-y-4 text-center">
        <h1 className="font-headline text-4xl font-bold text-primary">
          Khayal Ki University Application Form
        </h1>
        <p className="text-muted-foreground">
          Please fill out the form below to start your application process.
        </p>
      </div>
      <ApplicationForm />
    </div>
  );
}
