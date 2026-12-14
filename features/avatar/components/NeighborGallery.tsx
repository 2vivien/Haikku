'use client';

import type { Framing, RenderMode } from '../engine/types';
import type { NeighborGroupData, NeighborPreview } from '../hooks/useStudioState';

interface NeighborGalleryProps {
  readonly groups: readonly NeighborGroupData[];
  readonly onSelectSeed: (seed: string, mode: RenderMode, framing: Framing) => void;
}

function NeighborGroup({ title, items, onSelect }: { readonly title: string; readonly items: readonly NeighborPreview[]; readonly onSelect: (s: string, m: RenderMode, f: Framing) => void }) {
  return (
    <div className="space-y-3 rounded-lg border border-slate-100 bg-slate-50/40 p-3.5">
      <h3 className="text-xs font-bold uppercase tracking-wider text-slate-600">{title}</h3>
      <div className="grid grid-cols-3 gap-2.5 sm:grid-cols-6">
        {items.map((item) => (
          <button key={item.seed} type="button" onClick={() => onSelect(item.seed, item.mode, item.framing)} title={item.seed} aria-label={`Charger ${item.seed}`} className="group flex flex-col items-center gap-1.5 rounded-lg border border-slate-200 bg-white p-2 transition-colors hover:border-[#FF4500] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF4500] cursor-pointer">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={item.dataUri} alt={`Miniature de ${item.seed}`} width={56} height={56} referrerPolicy="no-referrer" className="h-14 w-14 rounded-full transition-transform group-hover:scale-105" />
            <span className="max-w-full truncate font-mono text-[11px] text-slate-500">{item.seed}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

/** Galerie séparée en 4 groupes : Streetwear (tête seule / avec vêtement) et Effet 3D (tête seule / avec vêtement). */
export function NeighborGallery({ groups, onSelectSeed }: NeighborGalleryProps) {
  return (
    <section id="voisins" className="rounded-xl border border-slate-200 bg-white p-6 space-y-5">
      <div className="flex items-baseline justify-between gap-4">
        <h2 className="font-display text-base font-semibold text-slate-900">4 groupes d&apos;exemples 2D</h2>
        <span className="text-xs text-slate-500">Cliquer sur une miniature pour la charger</span>
      </div>
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        {groups.map((g) => <NeighborGroup key={g.id} title={g.title} items={g.items} onSelect={onSelectSeed} />)}
      </div>
    </section>
  );
}
