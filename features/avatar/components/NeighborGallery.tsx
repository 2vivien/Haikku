'use client';

import type { Framing, RenderMode } from '../engine/types';
import type { NeighborGroupData } from '../hooks/useStudioState';
import { NeighborGroup } from './NeighborGroup';
import { PanelHeader } from './PanelHeader';

interface NeighborGalleryProps {
  readonly groups: readonly NeighborGroupData[];
  readonly activeSeed?: string;
  readonly onSelectSeed: (seed: string, mode: RenderMode, framing: Framing) => void;
}

/** Galerie des seeds voisines réparties par famille de rendu. */
export function NeighborGallery({ groups, activeSeed, onSelectSeed }: NeighborGalleryProps) {
  return (
    <section id="voisins" className="space-y-4">
      <PanelHeader title="Galerie" meta="Seeds voisines">
        <p className="text-[11px] text-subtle">Cliquer sur une vignette pour charger son portrait</p>
      </PanelHeader>
      <div className="grid grid-cols-1 gap-3 lg:grid-cols-2">
        {groups.map((group) => (
          <NeighborGroup key={group.id} id={group.id} items={group.items} activeSeed={activeSeed} onSelect={onSelectSeed} />
        ))}
      </div>
    </section>
  );
}
