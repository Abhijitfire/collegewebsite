import * as React from "react";
import { cn } from "@/lib/utils";

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost" | "accent";
  size?: "sm" | "md" | "lg";
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          "inline-flex items-center justify-center gap-2 rounded-md font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 disabled:pointer-events-none disabled:opacity-50 cursor-pointer",
          {
            "bg-primary text-primary-foreground hover:opacity-92 shadow-sm":
              variant === "primary",
            "bg-secondary text-secondary-foreground hover:bg-secondary/80 border border-border-subtle":
              variant === "secondary",
            "border border-border-subtle bg-transparent text-foreground hover:bg-secondary":
              variant === "outline",
            "bg-transparent text-foreground hover:bg-secondary/60":
              variant === "ghost",
            "bg-accent text-accent-foreground hover:opacity-92 shadow-sm":
              variant === "accent",
            "h-8 px-3 text-xs": size === "sm",
            "h-10 px-4 text-sm": size === "md",
            "h-12 px-6 text-base": size === "lg",
          },
          className
        )}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";
