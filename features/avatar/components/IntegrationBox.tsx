'use client';

import { useSyncExternalStore } from 'react';
import { CodeSnippet } from './CodeSnippet';
import { PanelHeader } from './PanelHeader';

interface IntegrationBoxProps {
  readonly apiPath: string;
  readonly size: number;
  readonly onSizeChange: (size: number) => void;
}

const SIZES = [64, 128, 256, 512] as const;
const emptySubscribe = () => () => {};

/** Zone d'intégration : taille de sortie et extraits prêts à copier. */
export function IntegrationBox({ apiPath, size, onSizeChange }: IntegrationBoxProps) {
  const configured = (process.env.NEXT_PUBLIC_BASE_URL ?? '').replace(/\/+$/, '');
  const origin = useSyncExternalStore(
    emptySubscribe,
    () => configured || window.location.origin,
    () => configured || 'https://exemple.fr'
  );

  return (
    <section id="integration" className="space-y-4 rounded-lg border border-line bg-surface p-5">
      <PanelHeader title="Intégration" meta="URL publique">
        <div className="flex items-center gap-1" role="group" aria-label="Taille de sortie">
          {SIZES.map((value) => (
            <button
              key={value}
              type="button"
              onClick={() => onSizeChange(value)}
              aria-label={`${value} pixels`}
              aria-pressed={size === value}
              className={`min-h-[32px] rounded-md px-2.5 font-mono text-[11px] tabular-nums transition-colors cursor-pointer ${size === value ? 'bg-ink text-canvas' : 'border border-line text-muted hover:border-line-strong hover:text-ink'}`}
            >
              {value}
            </button>
          ))}
        </div>
      </PanelHeader>
      <p className="text-[12px] leading-relaxed text-muted">
        Stockez seulement la seed de l’utilisateur : l’avatar se recalcule à l’identique à chaque appel.
      </p>
      <CodeSnippet url={`${origin}${apiPath}`} size={size} />
    </section>
  );
}
