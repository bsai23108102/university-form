import { applications } from "@/lib/data";
import { notFound } from "next/navigation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Check, FileDown, X } from "lucide-react";
import Link from "next/link";
import { Separator } from "@/components/ui/separator";

export default function ApplicationDetailPage({ params }: { params: { id: string } }) {
  const application = applications.find(app => app.id === params.id.toUpperCase());

  if (!application) {
    notFound();
  }

  const details = [
    { label: "Full Name", value: application.name },
    { label: "Email", value: application.email },
    { label: "CNIC", value: application.cnic },
    { label: "Program", value: application.program },
    { label: "Submitted On", value: application.submissionDate },
  ];

  return (
    <div className="p-4 md:p-8">
       <Button variant="outline" asChild className="mb-6">
        <Link href="/admin/applications">← Back to Applications</Link>
      </Button>
      <div className="grid gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-8">
            <Card>
                <CardHeader className="flex flex-row items-center justify-between">
                    <div className="flex items-center gap-4">
                        <Avatar className="h-16 w-16">
                            <AvatarImage src={application.avatar} />
                            <AvatarFallback className="text-xl">{application.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <div>
                            <CardTitle className="font-headline text-2xl">{application.name}</CardTitle>
                            <CardDescription>Application ID: {application.id}</CardDescription>
                        </div>
                    </div>
                    <Badge variant={application.status === 'Approved' ? 'default' : application.status === 'Rejected' ? 'destructive' : 'secondary'} className="text-sm">{application.status}</Badge>
                </CardHeader>
                <CardContent className="space-y-6">
                   <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4">
                    {details.map(detail => (
                        <div key={detail.label}>
                            <p className="text-sm text-muted-foreground">{detail.label}</p>
                            <p className="font-medium">{detail.value}</p>
                        </div>
                    ))}
                   </div>
                   <Separator />
                   <div>
                        <h4 className="font-semibold mb-3">Uploaded Documents</h4>
                        <div className="flex gap-4">
                            <Button variant="outline"><FileDown className="mr-2 h-4 w-4"/> Transcript.pdf</Button>
                            <Button variant="outline"><FileDown className="mr-2 h-4 w-4"/> CNIC.pdf</Button>
                        </div>
                   </div>
                </CardContent>
            </Card>
        </div>

        <div className="lg:col-span-1">
            <Card>
                <CardHeader>
                    <CardTitle className="font-headline">Review & Remarks</CardTitle>
                    <CardDescription>Provide your feedback and update the application status.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                    <div>
                        <Label htmlFor="remarks">Reviewer Remarks</Label>
                        <Textarea id="remarks" placeholder="e.g., Applicant meets all criteria..." className="mt-2" />
                    </div>
                    <div className="flex flex-col gap-2">
                        <Button className="bg-green-600 hover:bg-green-700"><Check className="mr-2 h-4 w-4" />Approve Application</Button>
                        <Button variant="destructive"><X className="mr-2 h-4 w-4" />Reject Application</Button>
                    </div>
                </CardContent>
            </Card>
        </div>
      </div>
    </div>
  );
}
