import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "outline" | "white" | "ghost";
type Size = "md" | "lg";

const base =
  "inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-[background-color,color,box-shadow,transform] duration-200 ease-out active:translate-y-px disabled:pointer-events-none disabled:opacity-60";
const variants: Record<Variant, string> = {
  primary: "bg-primary text-white shadow-lift hover:bg-primary-deep",
  outline: "border-2 border-primary text-primary hover:bg-primary hover:text-white",
  white: "bg-white text-primary hover:bg-mist",
  ghost: "text-primary hover:text-primary-deep underline-offset-4 hover:underline",
};
const sizes: Record<Size, string> = {
  md: "h-11 px-6 text-sm",
  lg: "h-13 px-8 text-base",
};

export function ArrowIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={cn("size-5 rtl:-scale-x-100", className)} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <circle cx="12" cy="12" r="10" />
      <path d="M8 12h8m-3-3 3 3-3 3" />
    </svg>
  );
}

type CommonProps = { variant?: Variant; size?: Size; className?: string; children: ReactNode; arrow?: boolean };

export function Button({ variant = "primary", size = "md", className, children, arrow, ...props }: CommonProps & Omit<ComponentProps<"button">, "children">) {
  return (
    <button className={cn(base, variants[variant], sizes[size], className)} {...props}>
      {children}
      {arrow && <ArrowIcon />}
    </button>
  );
}

export function ButtonLink({ variant = "primary", size = "md", className, children, arrow, href, ...props }: CommonProps & Omit<ComponentProps<typeof Link>, "children">) {
  return (
    <Link href={href} className={cn(base, variants[variant], sizes[size], className)} {...props}>
      {children}
      {arrow && <ArrowIcon />}
    </Link>
  );
}
