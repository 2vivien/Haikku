'use client';

import { Lock, RotateCcw } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { MascotTile, type MascotItem } from './MascotTile';
import { PanelHeader } from './PanelHeader';

interface MascotGalleryProps {
  readonly title: string;
  readonly items: readonly MascotItem[];
  readonly activeSeed?: string;
  readonly generation: number;
  readonly locked: boolean;
  readonly onSelectSeed: (seed: string) => void;
  readonly onRegenerate: () => void;
}

/** Galerie des 24 graines mascotte, avec régénération et état de verrouillage. */
export function MascotGallery({ title, items, activeSeed, generation, locked, onSelectSeed, onRegenerate }: MascotGalleryProps) {
  const reduceMotion = useReducedMotion();
  return (
    <section id="mascotte" aria-label={title} className="space-y-4 rounded-lg border border-line bg-surface p-5">
      <PanelHeader title="Galerie haïku" meta="Mascotte">
        <div className="flex items-center gap-3">
          {locked && (
            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-subtle" title="Catégorie verrouillée">
              <Lock className="h-3 w-3" aria-hidden="true" /> Catégorie verrouillée
            </span>
          )}
          <button type="button" onClick={onRegenerate} className="inline-flex min-h-[32px] items-center gap-1.5 rounded-md border border-line bg-raised px-2.5 text-[12px] font-medium text-ink transition-colors hover:border-line-strong cursor-pointer">
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" /> Régénérer
          </button>
        </div>
      </PanelHeader>
      <p className="text-[12px] leading-relaxed text-muted">24 graines poétiques déterministes prêtes à charger dans Haïku.</p>
      <motion.div
        key={generation}
        initial={reduceMotion ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.2, ease: 'easeOut' }}
        className="grid grid-cols-4 gap-2 sm:grid-cols-6 lg:grid-cols-12"
      >
        {items.map((item) => (
          <MascotTile key={item.seed} item={item} active={activeSeed === item.seed} onSelect={onSelectSeed} />
        ))}
      </motion.div>
    </section>
  );
}
