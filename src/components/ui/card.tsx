import type { HTMLAttributes } from "react";
import { cn } from "../../lib/utils";

type Props = HTMLAttributes<HTMLDivElement>;

export const Card = ({ className, ...p }: Props) => (
  <div className={cn("overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm", className)} {...p} />
);
export const CardContent = ({ className, ...p }: Props) => <div className={cn("p-6", className)} {...p} />;
export const CardTitle = ({ className, ...p }: HTMLAttributes<HTMLHeadingElement>) => (
  <h3 className={cn("text-lg font-bold text-slate-900", className)} {...p} />
);
export const CardDescription = ({ className, ...p }: HTMLAttributes<HTMLParagraphElement>) => (
  <p className={cn("mt-2 text-sm text-slate-600", className)} {...p} />
);
