import type { ReactNode } from 'react';

interface ControlSectionProps {
  readonly title: string;
  readonly hint?: string;
  readonly children: ReactNode;
}

/** Rubrique de réglages séparée par un filet, sans carte imbriquée. */
export function ControlSection({ title, hint, children }: ControlSectionProps) {
  return (
    <section className="space-y-4 border-t border-line pt-4 first:border-t-0 first:pt-0">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h3 className="text-[11px] font-semibold uppercase tracking-[0.1em] text-subtle">{title}</h3>
        {hint && <p className="text-[11px] text-subtle">{hint}</p>}
      </div>
      {children}
    </section>
  );
}
