import type { AnchorHTMLAttributes, ButtonHTMLAttributes } from "react";
import { cn } from "../../lib/utils";

const variants = {
  primary: "bg-sun-500 text-white hover:bg-sun-400 shadow-lg shadow-sun-500/30",
  secondary: "bg-white text-brand-700 hover:bg-brand-50",
  outline: "border border-white/70 text-white hover:bg-white/10",
  ghost: "text-brand-700 hover:bg-brand-50",
};
const sizes = { sm: "h-9 px-4 text-sm", md: "h-11 px-6", lg: "h-13 px-8 text-lg" };

type Variant = keyof typeof variants;
type Size = keyof typeof sizes;

export const buttonClasses = (variant: Variant = "primary", size: Size = "md", className?: string) =>
  cn(
    "inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-colors",
    "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sun-500 disabled:opacity-50",
    variants[variant],
    sizes[size],
    className,
  );

type Common = { variant?: Variant; size?: Size };

export function Button({ variant, size, className, ...props }: Common & ButtonHTMLAttributes<HTMLButtonElement>) {
  return <button className={buttonClasses(variant, size, className)} {...props} />;
}

export function ButtonLink({ variant, size, className, ...props }: Common & AnchorHTMLAttributes<HTMLAnchorElement>) {
  return <a className={buttonClasses(variant, size, className)} {...props} />;
}
