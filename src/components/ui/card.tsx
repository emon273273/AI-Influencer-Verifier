"use client";

import { forwardRef, type ComponentProps } from "react";
import {
  Card as MTCard,
  CardBody as MTCardBody,
  CardFooter as MTCardFooter,
  CardHeader as MTCardHeader,
} from "@material-tailwind/react";
import { cn } from "@/lib/utils";

export type CardProps = ComponentProps<typeof MTCard>;
export type CardHeaderProps = ComponentProps<typeof MTCardHeader>;
export type CardBodyProps = ComponentProps<typeof MTCardBody>;
export type CardFooterProps = ComponentProps<typeof MTCardFooter>;

export const Card = forwardRef<HTMLDivElement, CardProps>(function Card(
  { className, children, ...props },
  ref,
) {
  return (
    <MTCard ref={ref} className={cn(className)} {...props}>
      {children}
    </MTCard>
  );
});

export const CardHeader = forwardRef<HTMLDivElement, CardHeaderProps>(
  function CardHeader({ className, children, ...props }, ref) {
    return (
      <MTCardHeader ref={ref} className={cn(className)} {...props}>
        {children}
      </MTCardHeader>
    );
  },
);

export const CardBody = forwardRef<HTMLDivElement, CardBodyProps>(
  function CardBody({ className, children, ...props }, ref) {
    return (
      <MTCardBody ref={ref} className={cn(className)} {...props}>
        {children}
      </MTCardBody>
    );
  },
);

export const CardFooter = forwardRef<HTMLDivElement, CardFooterProps>(
  function CardFooter({ className, children, ...props }, ref) {
    return (
      <MTCardFooter ref={ref} className={cn(className)} {...props}>
        {children}
      </MTCardFooter>
    );
  },
);
