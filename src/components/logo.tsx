import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string }) {
  return (
    <div className={cn("flex items-center gap-2", className)}>
      <svg
        width="32"
        height="32"
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="text-primary"
      >
        <rect width="32" height="32" rx="8" fill="currentColor" />
        <path
          d="M12 10C12 8.89543 12.8954 8 14 8H18C19.1046 8 20 8.89543 20 10V24H18V18H14V24H12V10Z"
          fill="hsl(var(--primary-foreground))"
        />
        <path
          d="M16 12H18V16H16C14.8954 16 14 15.1046 14 14C14 12.8954 14.8954 12 16 12Z"
          fill="hsl(var(--primary-foreground))"
        />
      </svg>
      <span className="font-headline text-lg font-bold text-foreground">
        Purple Gate
      </span>
    </div>
  );
}
