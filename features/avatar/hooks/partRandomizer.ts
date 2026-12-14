'use client';

import { useSyncExternalStore } from 'react';
import type { PartKey } from './partKeys';

type PartRandomizer = (key: PartKey) => void;

let current: PartRandomizer | null = null;
const listeners = new Set<() => void>();

function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  return () => { listeners.delete(listener); };
}

function getSnapshot(): PartRandomizer | null {
  return current;
}

/**
 * Pont entre `useStudioState` et les contrôles : la page assemble déjà le studio
 * et ne peut pas recevoir de prop supplémentaire, donc le mélangeur actif est
 * publié ici plutôt que passé à travers l'arbre. Une seule instance de studio.
 * @param next Mélangeur de la session courante.
 * @returns Fonction de désenregistrement pour le nettoyage de l'effet.
 */
export function registerPartRandomizer(next: PartRandomizer): () => void {
  current = next;
  listeners.forEach((listener) => listener());
  return () => {
    if (current !== next) return;
    current = null;
    listeners.forEach((listener) => listener());
  };
}

/** Récupère le mélangeur publié, ou null avant l'enregistrement / côté serveur. */
export function usePartRandomizer(): PartRandomizer | null {
  return useSyncExternalStore(subscribe, getSnapshot, () => null);
}
