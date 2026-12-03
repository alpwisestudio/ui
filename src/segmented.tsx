'use client';

import { useRef, type KeyboardEvent, type ReactNode } from 'react';
import { cx } from './primitives.js';

export type SegmentedOption = string | { value: string; label: ReactNode };

export type SegmentedProps = {
  options: SegmentedOption[];
  value: string;
  onChange: (value: string) => void;
  /** Nome del gruppo per i lettori di schermo ("Chi"). Obbligatorio: il gruppo non ha una <label>. */
  label: string;
  /** Mostra il nome anche a schermo, a sinistra delle voci. */
  showLabel?: boolean;
  disabled?: boolean;
  className?: string;
};

/**
 * Due o tre scelte che si escludono, tutte visibili: un clic cambia (es. "Tutto il team" / "Seguiti da me").
 * Pattern radio group di WAI-ARIA: Tab entra sulla voce scelta, le frecce spostano e scelgono.
 */
export function Segmented({ options, value, onChange, label, showLabel, disabled, className }: SegmentedProps) {
  const opts = options.map((o) => (typeof o === 'string' ? { value: o, label: o } : o));
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const current = Math.max(0, opts.findIndex((o) => o.value === value));

  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    const n = opts.length;
    const next =
      e.key === 'ArrowRight' || e.key === 'ArrowDown' ? (i + 1) % n
      : e.key === 'ArrowLeft' || e.key === 'ArrowUp' ? (i - 1 + n) % n
      : e.key === 'Home' ? 0
      : e.key === 'End' ? n - 1
      : -1;
    if (next < 0) return;
    e.preventDefault();
    refs.current[next]?.focus();
    if (opts[next].value !== value) onChange(opts[next].value);
  };

  return (
    <div className={cx('al-seg', className)}>
      {showLabel && <span className="al-seg-label" aria-hidden="true">{label}</span>}
      <div role="radiogroup" aria-label={label} className="al-seg-group">
        {opts.map((o, i) => (
          <button
            key={o.value}
            ref={(el) => { refs.current[i] = el; }}
            type="button"
            role="radio"
            aria-checked={i === current}
            tabIndex={i === current ? 0 : -1}
            disabled={disabled}
            className="al-seg-opt"
            onClick={() => o.value !== value && onChange(o.value)}
            onKeyDown={(e) => onKeyDown(e, i)}
          >
            {o.label}
          </button>
        ))}
      </div>
    </div>
  );
}
