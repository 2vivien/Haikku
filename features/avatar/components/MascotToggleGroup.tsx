'use client';

import type { MascotToggleOption } from './mascotProps';

interface MascotToggleGroupProps<T extends string> {
  readonly label: string;
  readonly value: string;
  readonly options: readonly MascotToggleOption<T>[];
  readonly onChange: (value: T) => void;
}

/** Sélecteur segmenté pour cadrage, forme et transparence. */
export function MascotToggleGroup<T extends string>({ label, value, options, onChange }: MascotToggleGroupProps<T>) {
  return (
    <div role="group" aria-label={label} className="inline-flex rounded-md border border-line bg-inset p-1">
      {options.map((option) => {
        const active = option.value === value;
        return (
          <button
            key={option.value}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(option.value)}
            className={`min-h-[28px] rounded-md px-2.5 text-[11px] font-medium transition-colors cursor-pointer ${active ? 'bg-accent text-canvas' : 'text-muted hover:text-ink'}`}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}
