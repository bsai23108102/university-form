"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Check, Loader, UploadCloud } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Progress } from "@/components/ui/progress";
import { useToast } from "@/hooks/use-toast";
import { Badge } from "./ui/badge";

const personalInfoSchema = z.object({
  fullName: z.string().min(3, "Full name is required"),
  email: z.string().email("Invalid email address"),
  phone: z.string().min(10, "Invalid phone number"),
  cnic: z.string().regex(/^\d{5}-\d{7}-\d{1}$/, "CNIC must be in XXXXX-XXXXXXX-X format"),
});

const programInfoSchema = z.object({
  program: z.string().min(1, "Please select a program"),
  previousInstitution: z.string().min(3, "Previous institution is required"),
  gpa: z.coerce.number().min(2.0, "GPA must be at least 2.0").max(4.0, "GPA cannot exceed 4.0"),
});

const documentsSchema = z.object({
  transcript: z.any().refine((file) => file, "Transcript is required."),
  cnicCopy: z.any().refine((file) => file, "CNIC copy is required."),
});

const formSchema = personalInfoSchema.merge(programInfoSchema).merge(documentsSchema);

type FormData = z.infer<typeof formSchema>;

const steps = [
  { id: 1, name: "Personal Information", fields: ["fullName", "email", "phone", "cnic"] },
  { id: 2, name: "Program Information", fields: ["program", "previousInstitution", "gpa"] },
  { id: 3, name: "Document Upload", fields: ["transcript", "cnicCopy"] },
  { id: 4, name: "Review & Submit" },
];

export function ApplicationForm() {
  const [currentStep, setCurrentStep] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const form = useForm<FormData>({
    resolver: zodResolver(currentStep === 0 ? personalInfoSchema : currentStep === 1 ? programInfoSchema : documentsSchema),
    mode: "onChange",
  });

  const { watch, trigger, getValues } = form;
  const watchedFiles = watch(["transcript", "cnicCopy"]);

  const nextStep = async () => {
    const fields = steps[currentStep].fields;
    const output = await trigger(fields as (keyof FormData)[], { shouldFocus: true });
    if (!output) return;

    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const onSubmit = async (data: FormData) => {
    setIsSubmitting(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    setIsSubmitting(false);
    setCurrentStep(currentStep + 1);
    toast({
      title: "Application Submitted!",
      description: "Your application ID is APP006. You will be notified of updates via email.",
      variant: 'default',
    });
  };
  
  const progress = ((currentStep + 1) / (steps.length + 1)) * 100;
  
  if (currentStep === steps.length) {
    return (
        <Card className="mt-8 shadow-soft-purple">
            <CardContent className="p-8 text-center">
                <motion.div initial={{ scale: 0.5, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: "spring", stiffness: 260, damping: 20 }}>
                    <Check className="mx-auto h-16 w-16 rounded-full bg-green-100 p-3 text-green-600" />
                    <h2 className="mt-6 font-headline text-2xl font-bold text-primary">Application Submitted Successfully!</h2>
                    <p className="mt-2 text-muted-foreground">Your Application ID is <span className="font-bold text-foreground">APP006</span>.</p>
                    <p className="mt-1 text-muted-foreground">We've sent a confirmation to your email. You can track your application status using your ID.</p>
                    <Button onClick={() => setCurrentStep(0)} className="mt-6">Submit Another Application</Button>
                </motion.div>
            </CardContent>
        </Card>
    )
  }

  return (
    <Card className="mt-8 shadow-soft-purple">
      <CardContent className="p-4 md:p-8">
        <div className="mb-8 space-y-4">
            <h3 className="text-center font-headline text-lg text-primary">{`Step ${steps[currentStep].id}: ${steps[currentStep].name}`}</h3>
            <Progress value={progress} className="w-full" />
        </div>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentStep}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.3 }}
              >
                {currentStep === 0 && (
                  <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                    <FormField name="fullName" control={form.control} render={({ field }) => (
                      <FormItem>
                        <FormLabel>Full Name</FormLabel>
                        <FormControl><Input placeholder="John Doe" {...field} /></FormControl>
                        <FormMessage />
                      </FormItem>
                    )} />
                    <FormField name="email" control={form.control} render={({ field }) => (
                        <FormItem>
                          <FormLabel>Email Address</FormLabel>
                          <FormControl><Input placeholder="john.doe@example.com" {...field} /></FormControl>
                          <FormMessage />
                        </FormItem>
                    )} />
                    <FormField name="phone" control={form.control} render={({ field }) => (
                        <FormItem>
                          <FormLabel>Phone Number</FormLabel>
                          <FormControl><Input placeholder="0300-1234567" {...field} /></FormControl>
                          <FormMessage />
                        </FormItem>
                    )} />
                    <FormField name="cnic" control={form.control} render={({ field }) => (
                        <FormItem>
                          <FormLabel>CNIC</FormLabel>
                          <FormControl><Input placeholder="XXXXX-XXXXXXX-X" {...field} /></FormControl>
                          <FormMessage />
                        </FormItem>
                    )} />
                  </div>
                )}

                {currentStep === 1 && (
                  <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                    <FormField name="program" control={form.control} render={({ field }) => (
                        <FormItem>
                            <FormLabel>Program of Interest</FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                                <FormControl><SelectTrigger><SelectValue placeholder="Select a program" /></SelectTrigger></FormControl>
                                <SelectContent>
                                <SelectItem value="cs">Computer Science</SelectItem>
                                <SelectItem value="ba">Business Administration</SelectItem>
                                <SelectItem value="ee">Electrical Engineering</SelectItem>
                                <SelectItem value="ds">Data Science</SelectItem>
                                </SelectContent>
                            </Select>
                            <FormMessage />
                        </FormItem>
                    )} />
                    <FormField name="previousInstitution" control={form.control} render={({ field }) => (
                        <FormItem>
                          <FormLabel>Previous Institution</FormLabel>
                          <FormControl><Input placeholder="e.g. University of Example" {...field} /></FormControl>
                          <FormMessage />
                        </FormItem>
                    )} />
                    <FormField name="gpa" control={form.control} render={({ field }) => (
                        <FormItem className="md:col-span-2">
                          <FormLabel>Last GPA</FormLabel>
                          <FormControl><Input type="number" step="0.01" min="2.0" max="4.0" placeholder="e.g. 3.5" {...field} /></FormControl>
                          <FormMessage />
                        </FormItem>
                    )} />
                  </div>
                )}
                
                {currentStep === 2 && (
                    <div className="space-y-6">
                        {(['transcript', 'cnicCopy'] as const).map((docType) => (
                        <FormField
                            key={docType}
                            control={form.control}
                            name={docType}
                            render={({ field: { onChange, ...rest } }) => (
                            <FormItem>
                                <FormLabel className="capitalize">{docType.replace(/([A-Z])/g, ' $1')}</FormLabel>
                                <FormControl>
                                    <label className="flex w-full cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed border-border bg-muted/50 p-6 text-center hover:bg-muted/80">
                                        <UploadCloud className="h-10 w-10 text-muted-foreground" />
                                        <p className="mt-2 text-sm text-muted-foreground">
                                            {getValues(docType)
                                                ? <span className="font-semibold text-green-600">{(getValues(docType) as File).name} uploaded!</span>
                                                : "Click to upload or drag and drop"}
                                        </p>
                                        <p className="text-xs text-muted-foreground">PDF, PNG, JPG (MAX. 5MB)</p>
                                        <Input
                                            type="file"
                                            className="hidden"
                                            onChange={(e) => onChange(e.target.files ? e.target.files[0] : null)}
                                            {...rest}
                                        />
                                    </label>
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                            )}
                        />
                        ))}
                    </div>
                )}

                {currentStep === 3 && (
                  <div className="space-y-6">
                    <h3 className="font-headline text-xl font-bold text-primary">Review Your Application</h3>
                    <div>
                        <h4 className="font-semibold mb-2 border-b pb-1">Personal Information</h4>
                        <div className="grid grid-cols-2 gap-2 text-sm">
                            <p className="text-muted-foreground">Full Name:</p><p className="font-medium">{getValues("fullName")}</p>
                            <p className="text-muted-foreground">Email:</p><p className="font-medium">{getValues("email")}</p>
                            <p className="text-muted-foreground">Phone:</p><p className="font-medium">{getValues("phone")}</p>
                            <p className="text-muted-foreground">CNIC:</p><p className="font-medium">{getValues("cnic")}</p>
                        </div>
                    </div>
                    <div>
                        <h4 className="font-semibold mb-2 border-b pb-1">Program Information</h4>
                         <div className="grid grid-cols-2 gap-2 text-sm">
                            <p className="text-muted-foreground">Program:</p><p className="font-medium capitalize">{getValues("program")}</p>
                            <p className="text-muted-foreground">Previous Institution:</p><p className="font-medium">{getValues("previousInstitution")}</p>
                            <p className="text-muted-foreground">GPA:</p><p className="font-medium">{getValues("gpa")}</p>
                        </div>
                    </div>
                     <div>
                        <h4 className="font-semibold mb-2 border-b pb-1">Documents</h4>
                         <div className="space-y-2 text-sm">
                            <div className="flex justify-between items-center"><p className="text-muted-foreground">Transcript:</p><Badge variant="secondary" className="font-medium">{(getValues("transcript") as File)?.name}</Badge></div>
                             <div className="flex justify-between items-center"><p className="text-muted-foreground">CNIC Copy:</p><Badge variant="secondary" className="font-medium">{(getValues("cnicCopy") as File)?.name}</Badge></div>
                        </div>
                    </div>
                  </div>
                )}

              </motion.div>
            </AnimatePresence>

            <div className="mt-8 flex justify-between pt-5">
              <Button type="button" onClick={prevStep} disabled={currentStep === 0}>
                <ArrowLeft className="mr-2 h-4 w-4" /> Go Back
              </Button>
              {currentStep < steps.length - 2 && (
                <Button type="button" onClick={nextStep}>
                  Next Step <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              )}
              {currentStep === steps.length - 2 && (
                <Button type="button" onClick={nextStep}>
                  Review <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              )}
              {currentStep === steps.length - 1 && (
                <Button type="submit" disabled={isSubmitting}>
                  {isSubmitting ? (
                    <><Loader className="mr-2 h-4 w-4 animate-spin" /> Submitting...</>
                  ) : (
                    <>Submit Application <Check className="ml-2 h-4 w-4" /></>
                  )}
                </Button>
              )}
            </div>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
