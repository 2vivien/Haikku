'use client';

import { motion, useReducedMotion } from 'motion/react';
import { MascotToggleGroup } from './MascotToggleGroup';
import type { MascotToggleOption } from './mascotProps';

type Framing = 'bust' | 'full';
type Shape = 'circle' | 'rounded' | 'square';

interface MascotPreviewProps {
  readonly dataUri: string;
  readonly seed: string;
  readonly framing: string;
  readonly shape: string;
  readonly transparent: boolean;
  readonly onFraming: (value: Framing) => void;
  readonly onShape: (value: Shape) => void;
  readonly onTransparent: (value: boolean) => void;
}

const FRAMING: readonly MascotToggleOption<Framing>[] = [{ value: 'bust', label: 'Buste' }, { value: 'full', label: 'Corps entier' }];
const SHAPE: readonly MascotToggleOption<Shape>[] = [{ value: 'circle', label: 'Rond' }, { value: 'rounded', label: 'Arrondi' }, { value: 'square', label: 'Carré' }];
const TRANSPARENCY: readonly MascotToggleOption[] = [{ value: '0', label: 'Fond actif' }, { value: '1', label: 'Transparent' }];

/** Aperçu principal avec cadrage, forme et transparence, comme le dépôt mère. */
export function MascotPreview({ dataUri, seed, framing, shape, transparent, onFraming, onShape, onTransparent }: MascotPreviewProps) {
  const reduceMotion = useReducedMotion();
  const rounded = shape === 'circle' ? 'rounded-full' : shape === 'square' ? 'rounded-md' : 'rounded-lg';
  return (
    <div className="space-y-4 rounded-lg border border-line bg-surface p-5">
      <div className="flex min-h-[260px] items-center justify-center rounded-lg border border-line bg-inset p-5">
        <motion.div key={`${seed}-${framing}-${shape}-${transparent}`} initial={reduceMotion ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.2 }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={dataUri} alt={`Avatar mascotte pour la seed ${seed}`} width={240} height={240} referrerPolicy="no-referrer" className={`h-[240px] w-[240px] max-w-full select-none ${rounded}`} />
        </motion.div>
      </div>
      <div className="flex flex-wrap items-center justify-center gap-2">
        <MascotToggleGroup label="Cadrage" value={framing} options={FRAMING} onChange={onFraming} />
        <MascotToggleGroup label="Forme" value={shape} options={SHAPE} onChange={onShape} />
        <MascotToggleGroup label="Transparence" value={transparent ? '1' : '0'} options={TRANSPARENCY} onChange={(v) => onTransparent(v === '1')} />
      </div>
    </div>
  );
}
