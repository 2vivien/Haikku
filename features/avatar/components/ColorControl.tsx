'use client';

import { Check } from 'lucide-react';
import { perceptualLightness } from '../engine/config';
import type { HexColor, Palette } from '../engine/types';

interface ColorControlProps {
  readonly id: string;
  readonly label: string;
  readonly palette: Palette;
  readonly value: HexColor;
  readonly forced: boolean;
  readonly onToggleForce: () => void;
  readonly onSelect: (color: HexColor) => void;
}

/** Sélecteur de palette par pastilles avec bascule « forcer ». */
export function ColorControl({ id, label, palette, value, forced, onToggleForce, onSelect }: ColorControlProps) {
  return (
    <fieldset className="space-y-2.5">
      <div className="flex items-center justify-between gap-4">
        <legend className="text-sm font-semibold text-slate-900">
          {label} <span className="ml-1.5 font-mono text-xs font-normal text-slate-500">{value}</span>
        </legend>
        <label htmlFor={`${id}-force`} className="inline-flex items-center gap-2 text-xs font-medium text-slate-600 cursor-pointer select-none">
          <input id={`${id}-force`} type="checkbox" checked={forced} onChange={onToggleForce} className="h-4 w-4 rounded border-slate-300 accent-[#FF4500] focus-visible:ring-2 focus-visible:ring-[#FF4500]" />
          <span>Forcer</span>
        </label>
      </div>
      <div className="flex flex-wrap gap-2">
        {palette.map((color) => {
          const active = value === color;
          const darkIcon = perceptualLightness(color) > 65;
          return (
            <button key={color} type="button" onClick={() => onSelect(color)} aria-label={`${label} ${color}`} aria-pressed={active} style={{ backgroundColor: color }} className={`flex h-10 w-10 items-center justify-center rounded-lg border transition-transform hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF4500] focus-visible:ring-offset-2 cursor-pointer ${active ? 'border-slate-900 ring-2 ring-slate-900/20' : 'border-slate-300'}`}>
              {active && <Check className={`h-4 w-4 ${darkIcon ? 'text-slate-900' : 'text-white'}`} aria-hidden="true" />}
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}
