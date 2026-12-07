"use client";

import { forwardRef, type ComponentProps } from "react";
import { Button as MTButton } from "@material-tailwind/react";
import { cn } from "@/lib/utils";

export type ButtonProps = ComponentProps<typeof MTButton>;

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  function Button(
    {
      variant = "filled",
      color = "blue-gray",
      size = "md",
      className,
      children,
      ...props
    },
    ref,
  ) {
    return (
      <MTButton
        ref={ref}
        variant={variant}
        color={color}
        size={size}
        className={cn(className)}
        {...props}
      >
        {children}
      </MTButton>
    );
  },
);
