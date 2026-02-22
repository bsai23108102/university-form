"use client";

import { useState, useTransition } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { motion } from "framer-motion";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { ApplicationStatus } from "@/components/application-status";
import { applications, type Application } from "@/lib/data";
import { Loader, Search } from "lucide-react";

const formSchema = z.object({
  identifier: z.string().min(3, "Please enter a valid Application ID or CNIC"),
});

export default function TrackApplicationPage() {
  const [application, setApplication] = useState<Application | null>(null);
  const [notFound, setNotFound] = useState(false);
  const [isPending, startTransition] = useTransition();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: { identifier: "" },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    startTransition(() => {
        setNotFound(false);
        setApplication(null);

        // Simulate API call
        setTimeout(() => {
            const foundApp = applications.find(
                (app) => app.id === values.identifier.toUpperCase() || app.cnic === values.identifier
            );

            if (foundApp) {
                setApplication(foundApp);
            } else {
                setNotFound(true);
            }
        }, 1000);
    });
  }

  return (
    <div className="container mx-auto max-w-2xl px-4 py-12 md:px-6 md:py-16">
      <Card className="shadow-soft-purple">
        <CardHeader className="text-center">
          <CardTitle className="font-headline text-3xl text-primary">Track Your Application</CardTitle>
          <CardDescription>Enter your Application ID or CNIC to see your current status.</CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField
                control={form.control}
                name="identifier"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Application ID or CNIC</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., APP001 or 34101-1234567-1" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" className="w-full" disabled={isPending}>
                {isPending ? <Loader className="mr-2 h-4 w-4 animate-spin" /> : <Search className="mr-2 h-4 w-4" />}
                Track Status
              </Button>
            </form>
          </Form>

          {isPending && (
             <div className="mt-8 text-center text-muted-foreground">
                <Loader className="mx-auto h-8 w-8 animate-spin"/>
                <p className="mt-2">Searching for your application...</p>
             </div>
          )}

          {notFound && !isPending && (
             <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-8 rounded-md border border-destructive/50 bg-destructive/10 p-4 text-center text-destructive">
                <p className="font-medium">No application found with that identifier. Please check and try again.</p>
             </motion.div>
          )}

          {application && !isPending && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mt-8">
                <h3 className="mb-4 font-headline text-xl text-center text-foreground">Application Status for {application.name}</h3>
                <ApplicationStatus currentStatus={application.status} />
            </motion.div>
          )}

        </CardContent>
      </Card>
    </div>
  );
}
