'use client';

import type { MascotTab } from './mascotProps';

const TABS: readonly { readonly id: MascotTab; readonly label: string }[] = [
  { id: 'corps', label: 'Corps' },
  { id: 'visage', label: 'Visage' },
  { id: 'pose', label: 'Pose' },
  { id: 'tenue', label: 'Tenue' },
  { id: 'tete', label: 'Tête' },
  { id: 'accessoires', label: 'Accessoires' },
  { id: 'fond', label: 'Fond' },
];

interface MascotTabsProps {
  readonly active: MascotTab;
  readonly onSelect: (tab: MascotTab) => void;
}

/** Onglets Corps / Visage / Pose / Tenue / Tête / Accessoires / Fond. */
export function MascotTabs({ active, onSelect }: MascotTabsProps) {
  return (
    <div role="tablist" aria-label="Catégories de personnalisation" className="flex flex-wrap gap-1.5 border-b border-line pb-3">
      {TABS.map((tab) => {
        const selected = tab.id === active;
        return (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={selected}
            onClick={() => onSelect(tab.id)}
            className={`min-h-[34px] rounded-md px-3 text-[12px] font-semibold transition-colors cursor-pointer ${selected ? 'bg-accent text-canvas' : 'bg-raised text-muted hover:text-ink'}`}
          >
            {tab.label}
          </button>
        );
      })}
    </div>
  );
}
