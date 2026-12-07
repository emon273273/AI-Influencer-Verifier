"use client";

import { forwardRef, type ComponentProps } from "react";
import { IconButton as MTIconButton } from "@material-tailwind/react";
import { cn } from "@/lib/utils";

export type IconButtonProps = ComponentProps<typeof MTIconButton>;

export const IconButton = forwardRef<HTMLButtonElement, IconButtonProps>(
  function IconButton(
    {
      variant = "text",
      color = "blue-gray",
      size = "md",
      className,
      children,
      ...props
    },
    ref,
  ) {
    return (
      <MTIconButton
        ref={ref}
        variant={variant}
        color={color}
        size={size}
        className={cn(className)}
        {...props}
      >
        {children}
      </MTIconButton>
    );
  },
);
