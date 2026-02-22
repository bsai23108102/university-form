"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Check, Loader } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Progress } from "@/components/ui/progress";
import { Checkbox } from "@/components/ui/checkbox";
import { useToast } from "@/hooks/use-toast";
import { submitApplication } from "@/app/actions";

const formSchema = z.object({
  firstName: z.string().min(2, "First name is required"),
  lastName: z.string().min(2, "Last name is required"),
  fatherName: z.string().min(2, "Father name is required"),
  cnic: z.string().regex(/^\d{5}-\d{7}-\d{1}$/, "Format: XXXXX-XXXXXXX-X"),
  dateOfBirth: z.string().min(1, "Date of birth is required"),
  gender: z.string().min(1, "Gender is required"),
  email: z.string().email("Invalid email"),
  phone: z.string().min(10, "Invalid phone number"),
  address: z.string().min(5, "Address is required"),
  city: z.string().min(2, "City is required"),
  qualification: z.string().min(1, "Qualification is required"),
  boardInstitute: z.string().min(2, "Board / Institute is required"),
  passingYear: z.coerce.number().min(2000).max(2030, "Invalid year"),
  obtainedMarks: z.coerce.number().min(1, "Obtained marks required"),
  faculty: z.string().min(1, "Faculty is required"),
  program: z.string().min(1, "Program is required"),
  signatureName: z.string().min(2, "Signature name is required"),
  signatureDate: z.string().min(1, "Date is required"),
  declarationAgreed: z.literal(true, { errorMap: () => ({ message: "You must agree" }) }),
});

type FormData = z.infer<typeof formSchema>;

const steps = [
  { id: 1, name: "Personal Information", fields: ["firstName", "lastName", "fatherName", "cnic", "dateOfBirth", "gender", "email", "phone", "address", "city"] },
  { id: 2, name: "Academic & Program", fields: ["qualification", "boardInstitute", "passingYear", "obtainedMarks", "faculty", "program"] },
  { id: 3, name: "Review & Submit", fields: ["signatureName", "signatureDate", "declarationAgreed"] },
];

export function ApplicationForm() {
  const [currentStep, setCurrentStep] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    mode: "onChange",
    defaultValues: {
      firstName: "", lastName: "", fatherName: "", cnic: "", dateOfBirth: "", gender: "", email: "", phone: "", address: "", city: "",
      qualification: "", boardInstitute: "", passingYear: undefined, obtainedMarks: undefined,
      faculty: "", program: "",
      signatureName: "", signatureDate: new Date().toISOString().split("T")[0], declarationAgreed: undefined,
    },
  });

  const { trigger, getValues } = form;

  const nextStep = async () => {
    const fields = steps[currentStep].fields;
    if (fields) {
      const ok = await trigger(fields as (keyof FormData)[], { shouldFocus: true });
      if (!ok) return;
    }
    if (currentStep < steps.length - 1) setCurrentStep(currentStep + 1);
  };

  const prevStep = () => { if (currentStep > 0) setCurrentStep(currentStep - 1); };

  const onSubmit = async (data: FormData) => {
    setIsSubmitting(true);
    const result = await submitApplication(data);
    setIsSubmitting(false);
    if (!result.success) {
      toast({ title: "Submission Failed", description: result.error, variant: "destructive" });
      return;
    }
    setCurrentStep(steps.length);
    toast({ title: "Application Submitted!", description: `Your ID: ${result.applicationId}`, variant: "default" });
  };

  const progress = ((currentStep + 1) / (steps.length + 1)) * 100;

  if (currentStep === steps.length) {
    return (
      <Card className="mt-8 shadow-soft-purple">
        <CardContent className="p-8 text-center">
          <motion.div initial={{ scale: 0.5, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: "spring", stiffness: 260, damping: 20 }}>
            <Check className="mx-auto h-16 w-16 rounded-full bg-green-100 p-3 text-green-600" />
            <h2 className="mt-6 font-headline text-2xl font-bold text-primary">Application Submitted!</h2>
            <p className="mt-2 text-muted-foreground">You will be notified via email.</p>
            <Button onClick={() => { form.reset(); setCurrentStep(0); }} className="mt-6">Submit Another</Button>
          </motion.div>
        </CardContent>
      </Card>
    );
  }

  const renderTextField = ({ name, label, placeholder, type = "text", cls }: { name: keyof FormData; label: string; placeholder?: string; type?: string; cls?: string }) => (
    <FormField name={name} control={form.control} render={({ field }) => (
      <FormItem className={cls}>
        <FormLabel>{label}</FormLabel>
        <FormControl>
          <Input
            type={type}
            placeholder={placeholder}
            name={field.name}
            ref={field.ref}
            onBlur={field.onBlur}
            value={(field.value as string | number) ?? ""}
            onChange={field.onChange}
          />
        </FormControl>
        <FormMessage />
      </FormItem>
    )} />
  );

  const renderSelectField = ({ name, label, ph, opts, cls }: { name: keyof FormData; label: string; ph: string; opts: { v: string; l: string }[]; cls?: string }) => (
    <FormField name={name} control={form.control} render={({ field }) => (
      <FormItem className={cls}>
        <FormLabel>{label}</FormLabel>
        <Select onValueChange={field.onChange} value={(field.value as string) ?? ""}>
          <FormControl><SelectTrigger><SelectValue placeholder={ph} /></SelectTrigger></FormControl>
          <SelectContent>{opts.map(o => <SelectItem key={o.v} value={o.v}>{o.l}</SelectItem>)}</SelectContent>
        </Select>
        <FormMessage />
      </FormItem>
    )} />
  );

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
              <motion.div key={currentStep} initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -50 }} transition={{ duration: 0.3 }}>

                {currentStep === 0 && (
                  <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                    {renderTextField({ name: "firstName", label: "First Name", placeholder: "Ahmed" })}
                    {renderTextField({ name: "lastName", label: "Last Name", placeholder: "Khan" })}
                    {renderTextField({ name: "fatherName", label: "Father Name", placeholder: "Muhammad Khan" })}
                    {renderTextField({ name: "cnic", label: "CNIC", placeholder: "34101-1234567-1" })}
                    {renderTextField({ name: "dateOfBirth", label: "Date of Birth", type: "date" })}
                    {renderSelectField({ name: "gender", label: "Gender", ph: "Select", opts: [{ v: "Male", l: "Male" }, { v: "Female", l: "Female" }, { v: "Other", l: "Other" }] })}
                    {renderTextField({ name: "email", label: "Email", placeholder: "ahmed@example.com" })}
                    {renderTextField({ name: "phone", label: "Phone", placeholder: "0300-1234567" })}
                    {renderTextField({ name: "address", label: "Address", placeholder: "House # 12, Street 5", cls: "md:col-span-2" })}
                    {renderTextField({ name: "city", label: "City", placeholder: "Lahore" })}
                  </div>
                )}

                {currentStep === 1 && (
                  <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                    {renderSelectField({ name: "qualification", label: "Qualification", ph: "Select", opts: [
                      { v: "Matric", l: "Matric" }, { v: "Intermediate", l: "Intermediate" },
                      { v: "A-Levels", l: "A-Levels" }, { v: "Bachelor", l: "Bachelor" }, { v: "Other", l: "Other" },
                    ] })}
                    {renderTextField({ name: "boardInstitute", label: "Board / Institute", placeholder: "BISE Lahore" })}
                    {renderTextField({ name: "passingYear", label: "Passing Year", type: "number", placeholder: "2024" })}
                    {renderTextField({ name: "obtainedMarks", label: "Obtained Marks", type: "number", placeholder: "980" })}
                    {renderSelectField({ name: "faculty", label: "Faculty", ph: "Select", opts: [
                      { v: "Science", l: "Science" }, { v: "Arts", l: "Arts" },
                      { v: "Commerce", l: "Commerce" }, { v: "Engineering", l: "Engineering" }, { v: "IT", l: "Information Technology" },
                    ] })}
                    {renderSelectField({ name: "program", label: "Program", ph: "Select", opts: [
                      { v: "CS", l: "Computer Science" }, { v: "BA", l: "Business Administration" },
                      { v: "EE", l: "Electrical Engineering" }, { v: "DS", l: "Data Science" },
                      { v: "SE", l: "Software Engineering" }, { v: "Other", l: "Other" },
                    ] })}
                  </div>
                )}

                {currentStep === 2 && (
                  <div className="space-y-6">
                    <h3 className="font-headline text-xl font-bold text-primary">Review & Declaration</h3>
                    {([
                      { t: "Personal", rows: [["First Name", getValues("firstName")], ["Last Name", getValues("lastName")], ["Father", getValues("fatherName")], ["CNIC", getValues("cnic")], ["DOB", getValues("dateOfBirth")], ["Gender", getValues("gender")], ["Email", getValues("email")], ["Phone", getValues("phone")], ["Address", getValues("address")], ["City", getValues("city")]] },
                      { t: "Academic & Program", rows: [["Qualification", getValues("qualification")], ["Board", getValues("boardInstitute")], ["Year", getValues("passingYear")], ["Marks", getValues("obtainedMarks")], ["Faculty", getValues("faculty")], ["Program", getValues("program")]] },
                    ] as { t: string; rows: [string, unknown][] }[]).map(s => (
                      <div key={s.t}>
                        <h4 className="font-semibold mb-2 border-b pb-1">{s.t}</h4>
                        <div className="grid grid-cols-2 gap-2 text-sm">
                          {s.rows.filter(r => r[1]).map(([l, v]) => (
                            <div key={l} className="contents"><p className="text-muted-foreground">{l}:</p><p className="font-medium">{String(v)}</p></div>
                          ))}
                        </div>
                      </div>
                    ))}
                    <div className="mt-4 space-y-4 border-t pt-4">
                      <p className="text-sm text-muted-foreground">I declare that all the information provided is correct. False information may lead to cancellation.</p>
                      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                        {renderTextField({ name: "signatureName", label: "Full Name (as signature)", placeholder: "Ahmed Khan" })}
                        {renderTextField({ name: "signatureDate", label: "Date", type: "date" })}
                      </div>
                      <FormField name="declarationAgreed" control={form.control} render={({ field }) => (
                        <FormItem className="flex items-start space-x-3 space-y-0 rounded-md border p-4">
                          <FormControl><Checkbox checked={field.value === true} onCheckedChange={field.onChange} /></FormControl>
                          <div className="leading-none"><FormLabel>I agree to the declaration</FormLabel><FormMessage /></div>
                        </FormItem>
                      )} />
                    </div>
                  </div>
                )}

              </motion.div>
            </AnimatePresence>

            <div className="mt-8 flex justify-between pt-5">
              <Button type="button" onClick={prevStep} disabled={currentStep === 0}>
                <ArrowLeft className="mr-2 h-4 w-4" /> Back
              </Button>
              {currentStep < steps.length - 1 && (
                <Button type="button" onClick={nextStep}>
                  Next <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              )}
              {currentStep === steps.length - 1 && (
                <Button type="submit" disabled={isSubmitting}>
                  {isSubmitting ? <><Loader className="mr-2 h-4 w-4 animate-spin" /> Submitting...</> : <>Submit <Check className="ml-2 h-4 w-4" /></>}
                </Button>
              )}
            </div>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}