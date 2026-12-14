'use client';

import { motion } from 'motion/react';
import type { AvatarConfig } from '../engine/types';

interface AvatarPreviewProps {
  readonly dataUri: string;
  readonly seed: string;
  readonly config: AvatarConfig;
}

/** Affiche l'aperçu principal du portrait généré côté client sans requête réseau. */
export function AvatarPreview({ dataUri, seed, config }: AvatarPreviewProps) {
  const safeAlt = `Avatar portrait pour la seed ${seed || 'mascotte'} (${config.mode}, ${config.gender}, ${config.style}, ${config.expression})`;
  const modeLabel = config.mode === '3d' ? 'Effet 3D' : 'Anime 2D';
  const framingLabel = config.framing === 'tete' ? 'Tête seule' : `Avec vêtement · ${config.outfit}`;
  const genderLabel = config.gender === 'femme' ? 'Femme' : 'Homme';

  return (
    <div className="flex flex-col items-center py-4">
      <motion.div
        key={`${config.mode}-${config.gender}-${config.framing}-${config.style}-${config.expression}-${config.glasses}-${config.outfit}`}
        initial={{ scale: 0.97, opacity: 0.85 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
        className="rounded-full"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={dataUri}
          alt={safeAlt}
          width={264}
          height={264}
          referrerPolicy="no-referrer"
          className="h-[240px] w-[240px] sm:h-[264px] sm:w-[264px] rounded-full select-none"
        />
      </motion.div>
      <p className="mt-4 flex flex-wrap justify-center items-center gap-2 text-xs text-slate-500 font-mono tabular-nums">
        <span className="font-sans font-semibold text-slate-700">{modeLabel}</span>
        <span aria-hidden="true">·</span>
        <span className="font-sans font-semibold text-slate-700">{genderLabel}</span>
        <span aria-hidden="true">·</span>
        <span className="font-sans font-semibold text-slate-700">{framingLabel}</span>
        <span aria-hidden="true">·</span>
        <span>{config.style}</span>
      </p>
    </div>
  );
}
