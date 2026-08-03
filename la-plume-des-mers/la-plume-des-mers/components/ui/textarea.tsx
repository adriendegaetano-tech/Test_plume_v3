import * as React from "react";
import { cn } from "@/lib/utils";

export interface TextareaProps
  extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {}

const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, ...props }, ref) => {
    return (
      <textarea
        className={cn(
          "flex min-h-[140px] w-full rounded-lg border border-navy/15 bg-white/70 px-4 py-3 text-sm text-navy placeholder:text-navy/40 transition-colors duration-300 focus-visible:outline-none focus-visible:border-brass focus-visible:ring-1 focus-visible:ring-brass disabled:cursor-not-allowed disabled:opacity-50 dark:border-cream/15 dark:bg-navy-800/60 dark:text-cream dark:placeholder:text-cream/40",
          className
        )}
        ref={ref}
        {...props}
      />
    );
  }
);
Textarea.displayName = "Textarea";

export { Textarea };
