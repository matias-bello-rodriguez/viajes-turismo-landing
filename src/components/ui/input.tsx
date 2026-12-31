import type { InputHTMLAttributes } from "react";
import { cn } from "../../lib/utils";

export const Input = ({ className, ...p }: InputHTMLAttributes<HTMLInputElement>) => (
  <input
    className={cn(
      "h-11 w-full rounded-full border border-slate-300 bg-white px-5 text-slate-900 placeholder:text-slate-400",
      "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sun-500",
      className,
    )}
    {...p}
  />
);
