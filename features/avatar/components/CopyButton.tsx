'use client';

import { useEffect, useRef, useState } from 'react';
import { Check, Copy } from 'lucide-react';

type CopyVariant = 'solid' | 'outline' | 'ghost';

interface CopyButtonProps {
  readonly value: string | (() => string);
  readonly label: string;
  readonly variant?: CopyVariant;
  readonly className?: string;
}

const VARIANTS: Record<CopyVariant, string> = {
  solid: 'border border-accent bg-accent text-canvas hover:bg-accent-hover',
  outline: 'border border-line bg-raised text-ink hover:border-line-strong',
  ghost: 'border border-transparent text-muted hover:text-ink',
};

/** Bouton de copie avec retour d'état lisible par les lecteurs d'écran. */
export function CopyButton({ value, label, variant = 'outline', className = '' }: CopyButtonProps) {
  const [status, setStatus] = useState<'idle' | 'ok' | 'error'>('idle');
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => () => {
    if (timer.current) clearTimeout(timer.current);
  }, []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(typeof value === 'function' ? value() : value);
      setStatus('ok');
      if (timer.current) clearTimeout(timer.current);
      timer.current = setTimeout(() => setStatus('idle'), 1800);
    } catch {
      setStatus('error');
    }
  };

  return (
    <button
      type="button"
      onClick={copy}
      className={`inline-flex min-h-[34px] items-center justify-center gap-1.5 rounded-md px-2.5 text-[12px] font-medium transition-colors cursor-pointer ${VARIANTS[variant]} ${className}`}
    >
      {status === 'ok' ? <Check className="h-3.5 w-3.5 text-accent" aria-hidden="true" /> : <Copy className="h-3.5 w-3.5" aria-hidden="true" />}
      <span aria-live="polite">{status === 'ok' ? 'Copié' : status === 'error' ? 'Échec' : label}</span>
    </button>
  );
}
