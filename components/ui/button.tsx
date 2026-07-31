import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full text-sm font-semibold transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default:
          "bg-accent text-background shadow-[0_0_0_1px_rgba(255,210,31,0.2),0_8px_30px_-6px_rgba(255,210,31,0.45)] hover:bg-accent-strong hover:shadow-[0_0_0_1px_rgba(255,210,31,0.4),0_12px_40px_-6px_rgba(255,210,31,0.6)] hover:-translate-y-0.5 active:translate-y-0",
        outline:
          "border border-line bg-transparent text-foreground hover:border-accent hover:text-accent hover:-translate-y-0.5 active:translate-y-0",
        ghost: "text-foreground hover:bg-white/5 hover:text-accent",
        subtle:
          "bg-accent-dim text-accent hover:bg-accent/20 hover:-translate-y-0.5 active:translate-y-0",
        link: "text-accent underline-offset-4 hover:underline",
      },
      size: {
        default: "h-11 px-6",
        sm: "h-9 px-4 text-xs",
        lg: "h-13 px-8 text-base",
        icon: "h-11 w-11",
        iconSm: "h-9 w-9",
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
