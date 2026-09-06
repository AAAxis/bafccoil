import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** Normalise a displayed Israeli phone ("050-8950112") to a tel: href. */
export function telHref(display: string) {
  const digits = display.replace(/\D/g, "");
  return digits.startsWith("0") ? `tel:+972${digits.slice(1)}` : `tel:+${digits}`;
}

/** Strip zero-width and control characters that leaked from the WordPress export. */
export function cleanText(s: string) {
  return s.replace(/[​-‍﻿]/g, "").replace(/\s+/g, " ").trim();
}
