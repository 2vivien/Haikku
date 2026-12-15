'use client';

import type { MascotConfig } from '../engine/types';
import { ActionBar } from './ActionBar';
import { CopyButton } from './CopyButton';
import { PanelHeader } from './PanelHeader';

interface MascotOutputProps {
  readonly seed: string;
  readonly svg: string;
  readonly size: number;
  readonly mascotConfig: MascotConfig;
  readonly custom: boolean;
}

/** URL d'intégration et exports SVG/PNG, comme OutputPanel du dépôt mère. */
export function MascotOutput({ seed, svg, size, mascotConfig, custom }: MascotOutputProps) {
  const params = new URLSearchParams({ seed, category: 'mascotte' });
  if (size !== 256) params.set('size', String(size));
  if (custom) params.set('mascot', JSON.stringify(mascotConfig));
  const apiPath = `/api/avatar?${params}`;
  const pngApiPath = `/api/avatar?${new URLSearchParams({ ...Object.fromEntries(params), format: 'png' })}`;
  return (
    <div className="space-y-3 rounded-lg border border-line bg-surface p-4">
      <PanelHeader title="Utiliser cet avatar" meta="Export" />
      <p className="text-[12px] leading-relaxed text-muted">Même seed, même avatar pour toujours.</p>
      <div className="flex items-center gap-2">
        <input id="mascot-api-url" readOnly value={apiPath} aria-label="URL API" onFocus={(event) => event.currentTarget.select()}
          className="h-9 min-w-0 flex-1 rounded-md border border-line bg-inset px-3 font-mono text-[11px] text-muted" />
        <CopyButton value={apiPath} label="Copier" className="shrink-0" />
      </div>
      <ActionBar seed={seed} svg={svg} apiPath={apiPath} pngApiPath={pngApiPath} />
    </div>
  );
}
