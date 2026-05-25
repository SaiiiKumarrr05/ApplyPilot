import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium transition-colors",
  {
    variants: {
      variant: {
        default: "bg-neutral-100 text-neutral-800 dark:bg-neutral-800 dark:text-neutral-200",
        saved: "bg-blue-50 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300",
        applied: "bg-violet-50 text-violet-700 dark:bg-violet-900/30 dark:text-violet-300",
        interview: "bg-amber-50 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300",
        rejected: "bg-red-50 text-red-600 dark:bg-red-900/30 dark:text-red-300",
        offer: "bg-emerald-50 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return <div className={cn(badgeVariants({ variant }), className)} {...props} />;
}

export { Badge, badgeVariants };
