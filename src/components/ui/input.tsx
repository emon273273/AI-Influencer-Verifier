"use client";

import { forwardRef, type ComponentProps } from "react";
import { Input as MTInput } from "@material-tailwind/react";
import { cn } from "@/lib/utils";

/**
 * Material Tailwind's own `error` prop is a boolean. In our common UI,
 * `error` is the error message string (or undefined), which also drives
 * Material Tailwind's error styling.
 */
export type InputProps = Omit<ComponentProps<typeof MTInput>, "error"> & {
  error?: string;
  helperText?: string;
  containerClassName?: string;
};

export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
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
      <MTInput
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
});
