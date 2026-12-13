'use client';

interface VariantOption<T extends string | number> {
  readonly value: T;
  readonly label: string;
}

interface VariantControlProps<T extends string | number> {
  readonly id: string;
  readonly label: string;
  readonly options: readonly VariantOption<T>[];
  readonly value: T;
  readonly forced: boolean;
  readonly onToggleForce: () => void;
  readonly onSelect: (value: T) => void;
}

/** Sélecteur segmenté d'options discrètes avec bascule « forcer ». */
export function VariantControl<T extends string | number>({
  id, label, options, value, forced, onToggleForce, onSelect,
}: VariantControlProps<T>) {
  return (
    <fieldset className="space-y-2.5">
      <div className="flex items-center justify-between gap-4">
        <legend className="text-sm font-semibold text-slate-900">{label}</legend>
        <label htmlFor={`${id}-force`} className="inline-flex items-center gap-2 text-xs font-medium text-slate-600 cursor-pointer select-none">
          <input id={`${id}-force`} type="checkbox" checked={forced} onChange={onToggleForce} className="h-4 w-4 rounded border-slate-300 accent-[#FF4500] focus-visible:ring-2 focus-visible:ring-[#FF4500]" />
          <span>Forcer</span>
        </label>
      </div>
      <div className="flex flex-wrap gap-1.5">
        {options.map((option) => {
          const active = value === option.value;
          return (
            <button
              key={String(option.value)}
              type="button"
              onClick={() => onSelect(option.value)}
              aria-pressed={active}
              className={`min-h-[40px] rounded-lg px-3 py-1.5 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF4500] whitespace-nowrap cursor-pointer ${active ? 'bg-slate-900 text-white' : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50'}`}
            >
              {option.label}
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}
