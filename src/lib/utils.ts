import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Trims surrounding whitespace and accidental quotes from environment variable values.
 */
export function cleanEnv(value?: string): string {
  return (value ?? "").trim().replace(/^["']+|["']+$/g, "").trim();
}
