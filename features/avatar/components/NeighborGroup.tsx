'use client';

import type { Framing, RenderMode } from '../engine/types';
import type { AvatarGroupId } from '../hooks/controlOptions';
import type { NeighborPreview } from '../hooks/useStudioState';

const LABELS: Record<AvatarGroupId, string> = {
  'anime-tete': 'Streetwear · Tête seule',
  'anime-buste': 'Streetwear · Avec vêtement',
  '3d-tete': 'Effet 3D · Tête seule',
  '3d-buste': 'Effet 3D · Avec vêtement',
};

interface NeighborGroupProps {
  readonly id: AvatarGroupId;
  readonly items: readonly NeighborPreview[];
  readonly activeSeed?: string;
  readonly onSelect: (seed: string, mode: RenderMode, framing: Framing) => void;
}

/** Grille de vignettes d'une famille de portraits, avec état chargé discret. */
export function NeighborGroup({ id, items, activeSeed, onSelect }: NeighborGroupProps) {
  return (
    <div className="space-y-3 rounded-lg border border-line bg-surface p-3.5">
      <div className="flex items-center justify-between gap-2">
        <h3 className="font-display text-[12px] font-semibold text-ink">{LABELS[id]}</h3>
        <span className="font-mono text-[11px] text-subtle">{items.length} variantes</span>
      </div>
      <div className="grid grid-cols-3 gap-2 sm:grid-cols-6">
        {items.map((item) => {
          const active = activeSeed === item.seed;
          return (
            <button
              key={item.seed}
              type="button"
              onClick={() => onSelect(item.seed, item.mode, item.framing)}
              title={item.seed}
              aria-label={`Charger ${item.seed}`}
              aria-pressed={active}
              className={`flex min-w-0 flex-col items-center gap-1.5 rounded-md border p-2 transition-colors cursor-pointer ${active ? 'border-accent bg-accent/10' : 'border-line bg-inset hover:border-line-strong hover:bg-raised'}`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={item.dataUri} alt="" width={56} height={56} referrerPolicy="no-referrer" className="h-12 w-12 rounded-full sm:h-14 sm:w-14" />
              <span className={`w-full truncate text-center font-mono text-[10px] ${active ? 'text-accent' : 'text-subtle'}`}>{item.seed}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
