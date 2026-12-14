import * as React from "react";
import { cn } from "@/lib/utils";

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: "default" | "success" | "warning" | "danger" | "outline" | "accent";
}

export function Badge({
  className,
  variant = "default",
  ...props
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium tracking-wide",
        {
          "bg-primary/10 text-primary": variant === "default",
          "bg-emerald-50 text-emerald-800 border border-emerald-200":
            variant === "success",
          "bg-amber-50 text-amber-800 border border-amber-200":
            variant === "warning",
          "bg-rose-50 text-rose-800 border border-rose-200":
            variant === "danger",
          "border border-border-subtle text-foreground/80 bg-white":
            variant === "outline",
          "bg-accent/20 text-foreground border border-accent/40":
            variant === "accent",
        },
        className
      )}
      {...props}
    />
  );
}
