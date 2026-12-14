'use client';

import { Dices } from 'lucide-react';

interface StudioHeaderProps {
  readonly onRandomize: () => void;
}

/** Barre supérieure compacte : marque, navigation interne et action principale. */
export function StudioHeader({ onRandomize }: StudioHeaderProps) {
  return (
    <header className="sticky top-0 z-20 border-b border-line bg-canvas">
      <div className="mx-auto flex h-[60px] max-w-[1280px] items-center gap-4 px-5 sm:px-8">
        <a href="#atelier" aria-label="Haikku, revenir à l’atelier" className="flex shrink-0 items-center gap-2.5 rounded-md">
          <span aria-hidden="true" className="flex h-7 w-7 flex-col justify-center gap-[3px] rounded-md bg-accent px-[6px]">
            <span className="h-[2px] w-full bg-canvas" />
            <span className="h-[2px] w-3/4 bg-canvas" />
            <span className="h-[2px] w-1/2 bg-canvas" />
          </span>
          <span className="font-display text-[15px] font-bold tracking-tight text-ink">Haikku</span>
        </a>
        <span aria-hidden="true" className="hidden h-4 w-px bg-line sm:block" />
        <span className="hidden text-[12px] text-subtle sm:block">Studio d’avatars</span>
        <div className="ml-auto flex items-center gap-3">
          <nav aria-label="Navigation principale" className="hidden items-center gap-1 md:flex">
            <a href="#atelier" aria-current="page" className="rounded-md bg-raised px-2.5 py-1.5 text-[12px] font-medium text-ink">Atelier</a>
            <a href="#voisins" className="rounded-md px-2.5 py-1.5 text-[12px] font-medium text-muted transition-colors hover:bg-raised hover:text-ink">Galerie</a>
            <a href="#integration" className="rounded-md px-2.5 py-1.5 text-[12px] font-medium text-muted transition-colors hover:bg-raised hover:text-ink">Intégration</a>
          </nav>
          <span className="hidden font-mono text-[11px] text-subtle xl:block">/api/avatar</span>
          <button type="button" onClick={onRandomize} className="inline-flex h-8 shrink-0 items-center gap-1.5 rounded-md bg-accent px-3 text-[12px] font-semibold text-canvas transition-colors hover:bg-accent-hover cursor-pointer">
            <Dices className="h-3.5 w-3.5" aria-hidden="true" /> Aléatoire
          </button>
        </div>
      </div>
    </header>
  );
}
