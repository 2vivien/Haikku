'use client';

import { motion, useReducedMotion } from 'motion/react';
import type { AvatarConfig } from '../engine/types';

interface AvatarPreviewProps {
  readonly dataUri: string;
  readonly seed: string;
  readonly config: AvatarConfig;
}

/** Portrait principal sur fond d'atelier, avec fondu sobre à chaque changement. */
export function AvatarPreview({ dataUri, seed, config }: AvatarPreviewProps) {
  const reduceMotion = useReducedMotion();
  const signature = `${config.mode}-${config.gender}-${config.framing}-${config.style}-${config.expression}-${config.glasses}-${config.outfit}-${config.bgColor}-${config.skinColor}-${config.hairColor}-${config.accentColor}`;
  const safeAlt = `Portrait pour la seed ${seed || 'mascotte'} (${config.mode}, ${config.gender}, ${config.style})`;
  const details = [
    config.mode === '3d' ? 'Effet 3D' : 'Anime 2D',
    config.gender === 'femme' ? 'Femme' : 'Homme',
    config.framing === 'tete' ? 'Tête seule' : `Avec vêtement · ${config.outfit}`,
    config.style,
  ];

  return (
    <div className="space-y-3">
      <div className="flex min-h-[288px] items-center justify-center rounded-lg border border-line bg-inset p-6 sm:min-h-[336px]">
        {dataUri ? (
          <motion.div
            key={signature}
            initial={reduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={dataUri}
              alt={safeAlt}
              width={280}
              height={280}
              referrerPolicy="no-referrer"
              className="h-[224px] w-[224px] select-none rounded-full sm:h-[280px] sm:w-[280px]"
            />
          </motion.div>
        ) : (
          <p className="text-[13px] text-muted">Aucun aperçu disponible pour cette seed.</p>
        )}
      </div>
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 font-mono text-[11px] text-subtle">
        <span className="text-muted">{details.join(' · ')}</span>
        <span>SVG · {config.size} px</span>
      </div>
    </div>
  );
}
