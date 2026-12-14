import type { ReactNode } from 'react';

interface PanelHeaderProps {
  readonly title: string;
  readonly meta?: string;
  readonly children?: ReactNode;
}

/** En-tête de panneau : titre, métadonnée discrète et actions alignées à droite. */
export function PanelHeader({ title, meta, children }: PanelHeaderProps) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line pb-3">
      <div className="flex items-baseline gap-3">
        <h2 className="font-display text-sm font-semibold tracking-tight text-ink">{title}</h2>
        {meta && <span className="font-mono text-[11px] text-subtle">{meta}</span>}
      </div>
      {children}
    </div>
  );
}
