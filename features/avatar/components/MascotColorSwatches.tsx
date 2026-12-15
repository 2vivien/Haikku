'use client';

import { Check } from 'lucide-react';
import { COLOR_IDS, COLOR_PALETTE } from '../engine/mascot/catalog';
import { COLOR_LABELS } from '../engine/mascot/labels';
import { MascotLockButton } from './MascotLockButton';
import type { MascotColorSection } from './mascotProps';

interface MascotColorSwatchesProps {
  readonly section: MascotColorSection;
  readonly locked: boolean;
  readonly onToggleLock: () => void;
}

/** 12 pastilles de couleur pour la tenue ou le fond, avec verrou du slot. */
export function MascotColorSwatches({ section, locked, onToggleLock }: MascotColorSwatchesProps) {
  return (
    <section className="space-y-3">
      <div className="flex items-center justify-between gap-3">
        <h3 className="text-[12px] font-semibold text-ink">{section.title}</h3>
        <MascotLockButton label={section.title} locked={locked} onToggle={onToggleLock} />
      </div>
      <div role="group" aria-label={section.title} className="grid grid-cols-6 gap-2 sm:grid-cols-12">
        {COLOR_IDS.map((color) => {
          const active = color === section.selected;
          return (
            <button
              key={color}
              type="button"
              onClick={() => section.onSelect(color)}
              title={COLOR_LABELS[color]}
              aria-label={COLOR_LABELS[color]}
              aria-pressed={active}
              style={{ backgroundColor: COLOR_PALETTE[color] }}
              className={`flex h-9 w-full items-center justify-center rounded-md border transition-colors cursor-pointer ${active ? 'border-ink ring-2 ring-accent ring-offset-2 ring-offset-surface' : 'border-line hover:border-line-strong'}`}
            >
              {active && <Check className="h-3.5 w-3.5 text-[#14121D]" aria-hidden="true" />}
            </button>
          );
        })}
      </div>
    </section>
  );
}
