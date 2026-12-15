'use client';

import { MascotLockButton } from './MascotLockButton';
import type { MascotGridSection } from './mascotProps';

interface MascotOptionGridProps {
  readonly section: MascotGridSection;
  readonly locked: boolean;
  readonly onToggleLock: () => void;
}

/** Grille de vignettes d'options avec bouton Verrouiller par slot. */
export function MascotOptionGrid({ section, locked, onToggleLock }: MascotOptionGridProps) {
  return (
    <section className="space-y-3">
      <div className="flex items-center justify-between gap-3">
        <h3 className="text-[12px] font-semibold text-ink">{section.title}</h3>
        <MascotLockButton label={section.title} locked={locked} onToggle={onToggleLock} />
      </div>
      <div role="group" aria-label={section.title} className="grid grid-cols-3 gap-2 sm:grid-cols-4 md:grid-cols-6">
        {section.choices.map((choice) => {
          const active = choice.value === section.selected;
          return (
            <button
              key={String(choice.value)}
              type="button"
              aria-pressed={active}
              title={choice.label}
              onClick={() => section.onSelect(choice.value)}
              className={`flex min-w-0 flex-col items-center gap-1.5 rounded-md border p-2 transition-colors cursor-pointer ${active ? 'border-accent bg-accent/10 text-ink' : 'border-line bg-inset text-muted hover:border-line-strong hover:text-ink'}`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={choice.preview} alt="" width={56} height={56} referrerPolicy="no-referrer" className="h-12 w-12 rounded-md" />
              <span className="w-full truncate text-center text-[11px] font-medium">{choice.label}</span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
