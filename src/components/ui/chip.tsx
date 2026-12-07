"use client";

import type { ComponentProps } from "react";
import { Chip as MTChip } from "@material-tailwind/react";
import { cn } from "@/lib/utils";

export type ChipProps = ComponentProps<typeof MTChip>;

export function Chip({
  size = "sm",
  variant = "filled",
  color = "blue-gray",
  className,
  ...props
}: ChipProps) {
  return (
    <MTChip
      size={size}
      variant={variant}
      color={color}
      className={cn(className)}
      {...props}
    />
  );
}
