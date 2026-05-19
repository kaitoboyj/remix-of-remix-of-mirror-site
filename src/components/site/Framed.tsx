import type { HTMLAttributes, ReactNode } from "react";

export function FramedCard({
  children,
  className = "",
  ...rest
}: { children: ReactNode } & HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={`surface-card corner-frame ${className}`} {...rest}>
      <span className="c-bl" />
      <span className="c-br" />
      {children}
    </div>
  );
}

export function SectionTag({ children }: { children: ReactNode }) {
  return (
    <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.3em] text-primary-glow">
      <span className="h-px w-6 bg-primary-glow/60" />
      {children}
      <span className="h-px w-6 bg-primary-glow/60" />
    </div>
  );
}
