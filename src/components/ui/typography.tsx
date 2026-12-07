"use client";

import { forwardRef, type ComponentProps } from "react";
import { Typography as MTTypography } from "@material-tailwind/react";
import { cn } from "@/lib/utils";

export type TypographyProps = ComponentProps<typeof MTTypography>;

export const Typography = forwardRef<HTMLElement, TypographyProps>(
  function Typography({ className, children, ...props }, ref) {
    return (
      <MTTypography ref={ref} className={cn(className)} {...props}>
        {children}
      </MTTypography>
    );
  },
);
