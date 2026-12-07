"use client";

import { forwardRef, type ComponentProps } from "react";
import { Textarea as MTTextarea } from "@material-tailwind/react";
import { cn } from "@/lib/utils";

/**
 * Material Tailwind's own `error` prop is a boolean. In our common UI,
 * `error` is the error message string (or undefined), which also drives
 * Material Tailwind's error styling.
 */
export type TextareaProps = Omit<
  ComponentProps<typeof MTTextarea>,
  "error"
> & {
  error?: string;
  helperText?: string;
  containerClassName?: string;
};

// Note: Material Tailwind forwards this ref to its container <div> (it has
// no textareaRef prop), so form libraries should control Textarea via
// value/onChange rather than ref registration.
export const Textarea = forwardRef<HTMLDivElement, TextareaProps>(
  function Textarea(
    {
      error,
      helperText,
      containerClassName,
      className,
      size = "md",
      color = "blue-gray",
      ...props
    },
    ref,
  ) {
    return (
      <div className={cn("w-full", containerClassName)}>
        <MTTextarea
          ref={ref}
          size={size}
          color={color}
          error={!!error}
          className={className}
          {...props}
        />
        {error || helperText ? (
          <p
            className={cn(
              "mt-1.5 text-xs",
              error ? "text-red-500" : "text-gray-500",
            )}
          >
            {error ?? helperText}
          </p>
        ) : null}
      </div>
    );
  },
);
