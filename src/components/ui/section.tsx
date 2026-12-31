import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "../../lib/utils";
import { Badge } from "./badge";

export const Container = ({ className, ...p }: HTMLAttributes<HTMLDivElement>) => (
  <div className={cn("mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8", className)} {...p} />
);

type SectionProps = HTMLAttributes<HTMLElement> & { eyebrow?: string; title?: string; subtitle?: string; children: ReactNode };

export function Section({ id, eyebrow, title, subtitle, className, children, ...p }: SectionProps) {
  const headingId = id && title ? `${id}-titulo` : undefined;
  return (
    <section id={id} aria-labelledby={headingId} className={cn("py-20 sm:py-24", className)} {...p}>
      <Container>
        {title && (
          <header className="mx-auto mb-12 max-w-2xl text-center">
            {eyebrow && <Badge>{eyebrow}</Badge>}
            <h2 id={headingId} className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              {title}
            </h2>
            {subtitle && <p className="mt-4 text-lg text-slate-600">{subtitle}</p>}
          </header>
        )}
        {children}
      </Container>
    </section>
  );
}
