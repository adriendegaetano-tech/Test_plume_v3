import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full text-sm font-medium tracking-wide transition-all duration-300 ease-premium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brass focus-visible:ring-offset-2 focus-visible:ring-offset-cream disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        default:
          "bg-navy text-cream hover:bg-navy-600 shadow-premium hover:shadow-premium-lg hover:-translate-y-0.5",
        outline:
          "border border-navy/25 text-navy bg-transparent hover:bg-navy hover:text-cream dark:border-cream/30 dark:text-cream dark:hover:bg-cream dark:hover:text-navy",
        ghost:
          "bg-transparent text-navy hover:bg-navy/5 dark:text-cream dark:hover:bg-cream/10",
        brass:
          "bg-brass text-cream hover:bg-brass-dark shadow-premium hover:shadow-premium-lg hover:-translate-y-0.5",
        link: "text-navy underline-offset-4 hover:underline dark:text-cream",
      },
      size: {
        default: "h-12 px-7 py-2",
        sm: "h-10 px-5 text-xs",
        lg: "h-14 px-9 text-base",
        icon: "h-11 w-11",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
