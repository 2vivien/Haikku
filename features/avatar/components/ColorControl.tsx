'use client';

import { Check } from 'lucide-react';
import { perceptualLightness } from '../engine/config';
import type { HexColor, Palette } from '../engine/types';
import type { PartKey } from '../hooks/partKeys';
import { ForceToggle } from './ForceToggle';
import { RandomizePartButton } from './RandomizePartButton';

interface ColorControlProps {
  readonly id: string;
  readonly label: string;
  readonly palette: Palette;
  readonly value: HexColor;
  readonly forced: boolean;
  readonly onToggleForce: () => void;
  readonly onSelect: (color: HexColor) => void;
  readonly part?: PartKey;
}

/** Sélecteur de palette par pastilles avec valeur hex et forçage explicite. */
export function ColorControl({ id, label, palette, value, forced, onToggleForce, onSelect, part }: ColorControlProps) {
  return (
    <div role="group" aria-labelledby={`${id}-label`} className="space-y-2">
      <div className="flex items-center justify-between gap-3">
        <span id={`${id}-label`} className="text-[12px] font-semibold text-ink">
          {label} <span className="ml-1 font-mono text-[11px] font-normal text-subtle">{value}</span>
        </span>
        <div className="flex shrink-0 items-center gap-2">
          {part && <RandomizePartButton part={part} label={label} />}
          <ForceToggle id={`${id}-force`} forced={forced} onToggle={onToggleForce} />
        </div>
      </div>
      <div className="flex flex-wrap gap-2">
        {palette.map((color) => {
          const active = value === color;
          return (
            <button
              key={color}
              type="button"
              onClick={() => onSelect(color)}
              aria-label={`${label} ${color}`}
              aria-pressed={active}
              style={{ backgroundColor: color }}
              className={`flex h-8 w-8 items-center justify-center rounded-md border transition-colors cursor-pointer ${active ? 'border-ink ring-2 ring-accent ring-offset-2 ring-offset-surface' : 'border-line hover:border-line-strong'}`}
            >
              {active && <Check className={`h-3.5 w-3.5 ${perceptualLightness(color) > 65 ? 'text-[#14121D]' : 'text-white'}`} aria-hidden="true" />}
            </button>
          );
        })}
      </div>
    </div>
  );
}
