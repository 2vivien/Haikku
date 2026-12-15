'use client';

import type { MascotCategory } from './mascotProps';

const OPTIONS: readonly { readonly value: MascotCategory; readonly label: string }[] = [
  { value: 'mascotte', label: 'Mascotte' },
  { value: 'streetwear', label: 'Streetwear' },
];

interface CategorySwitchProps {
  readonly value: MascotCategory;
  readonly onChange: (value: MascotCategory) => void;
}

/** Bascule entre le studio mascotte et le studio streetwear. */
export function CategorySwitch({ value, onChange }: CategorySwitchProps) {
  return (
    <div role="group" aria-label="Catégorie d'avatar" className="inline-flex rounded-md border border-line bg-inset p-1">
      {OPTIONS.map((option) => {
        const active = option.value === value;
        return (
          <button
            key={option.value}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(option.value)}
            className={`min-h-[32px] rounded-md px-3 text-[12px] font-semibold transition-colors cursor-pointer ${active ? 'bg-accent text-canvas' : 'text-muted hover:text-ink'}`}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}
