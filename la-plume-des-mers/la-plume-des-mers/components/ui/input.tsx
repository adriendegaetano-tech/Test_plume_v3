import * as React from "react";
import { cn } from "@/lib/utils";

export interface InputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type, ...props }, ref) => {
    return (
      <input
        type={type}
        className={cn(
          "flex h-12 w-full rounded-lg border border-navy/15 bg-white/70 px-4 py-2 text-sm text-navy placeholder:text-navy/40 transition-colors duration-300 focus-visible:outline-none focus-visible:border-brass focus-visible:ring-1 focus-visible:ring-brass disabled:cursor-not-allowed disabled:opacity-50 dark:border-cream/15 dark:bg-navy-800/60 dark:text-cream dark:placeholder:text-cream/40",
          className
        )}
        ref={ref}
        {...props}
      />
    );
  }
);
Input.displayName = "Input";

export { Input };
