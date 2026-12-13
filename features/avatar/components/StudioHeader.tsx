'use client';

import { Dices } from 'lucide-react';

interface StudioHeaderProps {
  readonly onRandomize: () => void;
}

/** Barre supérieure à trois zones : marque, navigation et action principale. */
export function StudioHeader({ onRandomize }: StudioHeaderProps) {
  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-8 px-6 py-4">
        <a
          href="#atelier"
          className="font-display text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF4500] rounded"
        >
          Mascotte Studio
        </a>
        <nav aria-label="Navigation principale" className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600">
          <a href="#atelier" className="hover:text-slate-900 transition-colors whitespace-nowrap shrink-0">
            Atelier
          </a>
          <a href="#voisins" className="hover:text-slate-900 transition-colors whitespace-nowrap shrink-0">
            Voisins
          </a>
          <a href="#integration" className="hover:text-slate-900 transition-colors whitespace-nowrap shrink-0">
            Intégration
          </a>
        </nav>
        <button
          type="button"
          onClick={onRandomize}
          className="inline-flex items-center gap-2 rounded-lg bg-[#FF4500] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#E03D00] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF4500] focus-visible:ring-offset-2 whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Dices className="h-4 w-4" aria-hidden="true" />
          <span>Aléatoire</span>
        </button>
      </div>
    </header>
  );
}
