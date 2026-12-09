import * as React from "react";
import { cn } from "@/lib/utils/cn";

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: "default" | "teal" | "sky" | "outline" | "amber" | "slate";
}

export function Badge({
  className,
  variant = "default",
  ...props
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded px-2 py-0.5 text-xs font-medium",
        {
          "bg-slate-100 text-slate-800 dark:bg-slate-800 dark:text-slate-200":
            variant === "default" || variant === "slate",
          "bg-sky-50 text-sky-800 border border-sky-200 dark:bg-sky-950/60 dark:text-sky-300 dark:border-sky-800":
            variant === "teal" || variant === "sky",
          "border border-slate-300 text-slate-700 dark:border-slate-700 dark:text-slate-300":
            variant === "outline",
          "bg-amber-50 text-amber-800 border border-amber-200 dark:bg-amber-950/50 dark:text-amber-300 dark:border-amber-800":
            variant === "amber",
        },
        className
      )}
      {...props}
    />
  );
}
