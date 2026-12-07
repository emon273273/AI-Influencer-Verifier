import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Merges Tailwind class names, resolving conflicting classes
 * (later classes win) and ignoring falsy values.
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
