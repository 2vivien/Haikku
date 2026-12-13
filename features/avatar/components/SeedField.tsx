'use client';

import { Dices } from 'lucide-react';

interface SeedFieldProps {
  readonly seed: string;
  readonly onChange: (value: string) => void;
  readonly onRandomize: () => void;
}

/** Champ de saisie de la seed déterministe avec bouton de tirage aléatoire. */
export function SeedField({ seed, onChange, onRandomize }: SeedFieldProps) {
  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between">
        <label htmlFor="seed-input" className="text-sm font-semibold text-slate-900">
          Seed
        </label>
        <span className="text-xs text-slate-500 font-mono tabular-nums">
          {seed.length}/64
        </span>
      </div>
      <div className="flex items-center gap-2">
        <input
          id="seed-input"
          type="text"
          value={seed}
          maxLength={64}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Ex. vivien, user_42..."
          className="h-11 w-full rounded-lg border border-slate-300 bg-white px-3.5 font-mono text-sm text-slate-900 placeholder:text-slate-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF4500]"
        />
        <button
          type="button"
          onClick={onRandomize}
          aria-label="Tirer une seed aléatoire"
          className="inline-flex h-11 items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-4 text-sm font-medium text-slate-800 hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF4500] whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Dices className="h-4 w-4 text-[#FF4500]" aria-hidden="true" />
          <span>Aléatoire</span>
        </button>
      </div>
    </div>
  );
}
