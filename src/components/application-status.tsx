import { cn } from "@/lib/utils";
import { Check, Loader, FileText, Search, X, Hourglass } from "lucide-react";
import type { Application } from "@/lib/data";

const statusSteps = [
  { name: 'Submitted', icon: <FileText className="h-5 w-5" /> },
  { name: 'Under Review', icon: <Search className="h-5 w-5" /> },
];

const finalStatusIcons = {
    'Approved': <Check className="h-5 w-5" />,
    'Rejected': <X className="h-5 w-5" />
}

export function ApplicationStatus({ currentStatus }: { currentStatus: Application['status'] }) {
    
  const getStepIndex = (status: Application['status']) => {
    switch (status) {
        case 'Pending':
        case 'Submitted':
            return 0;
        case 'Under Review':
            return 1;
        case 'Approved':
        case 'Rejected':
            return 2;
        default:
            return -1;
    }
  }

  const currentStepIndex = getStepIndex(currentStatus);

  const finalStep = currentStatus === 'Approved' || currentStatus === 'Rejected'
    ? { name: currentStatus, icon: finalStatusIcons[currentStatus] }
    : { name: 'Decision', icon: <Hourglass className="h-5 w-5" /> };
  
  const allSteps = [...statusSteps, finalStep];

  return (
    <div className="w-full">
      <ol className="relative flex w-full items-center justify-between text-sm font-medium text-center text-gray-500">
        {allSteps.map((step, index) => {
          const isCompleted = index < currentStepIndex;
          const isCurrent = index === currentStepIndex && currentStatus !== 'Pending';
          const isFinalRejected = (currentStatus === 'Rejected' && index === allSteps.length -1)

          return (
            <li key={step.name} className={cn("flex w-full items-center", { "text-primary": isCompleted || isCurrent }, { 'text-destructive': isFinalRejected})}>
                <div className="flex w-full items-center">
                    <div className={cn(
                        "flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2",
                        isCompleted ? "border-primary bg-primary text-primary-foreground" : "",
                        isCurrent ? "border-primary bg-primary/10 text-primary" : "",
                        isFinalRejected && "border-destructive bg-destructive text-destructive-foreground",
                        !isCompleted && !isCurrent && !isFinalRejected && "border-border bg-card",
                    )}>
                        {step.icon}
                    </div>
                    <div className={cn(
                        "w-full h-1", 
                        isCompleted ? "bg-primary" : "bg-border",
                        isFinalRejected && "bg-destructive"
                    )}></div>
                </div>
                <div className="absolute top-12 -translate-x-1/2 left-1/2 transform w-24 text-center">
                    <p className="font-semibold text-xs whitespace-nowrap">{step.name}</p>
                </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
