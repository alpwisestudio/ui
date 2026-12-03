'use client';

import { useEffect, useId, useLayoutEffect, useRef, useState, type KeyboardEvent, type ReactNode } from 'react';
import { cx, Icon } from './primitives.js';

export type SelectOption = string | { value: string; label: ReactNode; count?: number; hint?: ReactNode; disabled?: boolean };
type Opt = { value: string; label: ReactNode; text: string; count?: number; hint?: ReactNode; disabled?: boolean };

const norm = (o: SelectOption): Opt =>
  typeof o === 'string'
    ? { value: o, label: o, text: o }
    : { ...o, text: typeof o.label === 'string' ? o.label : o.value };

export type SelectProps = {
  options: SelectOption[];
  /** Valore controllato. Con `defaultValue` il componente tiene lo stato da solo. */
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  /** Nome del campo: un input nascosto porta il valore nel form. */
  name?: string;
  /** Testo quando non c'è un valore (o il valore non è tra le opzioni). */
  placeholder?: ReactNode;
  /**
   * `field`: largo quanto il contenitore, come gli altri input (va dentro `Field`).
   * `filter`: compatto, con l'etichetta dentro ("Stato · Tutti") e un colore diverso quando è attivo.
   */
  variant?: 'field' | 'filter';
  /** Etichetta dentro il bottone: obbligatoria per `filter`, che non ha una `<label>` fuori. */
  label?: ReactNode;
  /** Valore che conta come "nessun filtro": con questo il filtro non è evidenziato. Di default ''. */
  emptyValue?: string;
  id?: string;
  invalid?: boolean;
  required?: boolean;
  disabled?: boolean;
  className?: string;
  'aria-describedby'?: string;
};

/**
 * Tendina con l'elenco disegnato dal design system (non quello del sistema operativo).
 * Segue il pattern "select-only combobox" di WAI-ARIA: il focus resta sul bottone, le frecce scorrono le voci,
 * Invio o Spazio scelgono, Esc chiude, le lettere saltano alla voce che inizia così.
 */
export function Select({
  options, value, defaultValue, onChange, name, placeholder = 'Scegli…', variant = 'field', label, emptyValue = '',
  id, invalid, required, disabled, className, 'aria-describedby': describedBy,
}: SelectProps) {
  const opts = options.map(norm);
  const [inner, setInner] = useState(defaultValue ?? emptyValue);
  const current = value ?? inner;
  const selectedIndex = opts.findIndex((o) => o.value === current);
  const selected = selectedIndex >= 0 ? opts[selectedIndex] : undefined;

  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);
  const [up, setUp] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const typed = useRef({ text: '', at: 0 });
  const auto = useId();
  const baseId = id ?? auto;
  const listId = `${baseId}-list`;
  const labelId = `${baseId}-label`;
  const valueId = `${baseId}-value`;
  const optId = (i: number) => `${baseId}-opt-${i}`;

  const enabled = (i: number) => i >= 0 && i < opts.length && !opts[i].disabled;
  const step = (from: number, dir: 1 | -1) => {
    for (let i = from + dir; i >= 0 && i < opts.length; i += dir) if (enabled(i)) return i;
    return from;
  };
  const first = () => step(-1, 1);
  const last = () => step(opts.length, -1);

  const show = (at?: number) => {
    if (disabled) return;
    setActive(at ?? (enabled(selectedIndex) ? selectedIndex : first()));
    setOpen(true);
  };
  const choose = (i: number) => {
    if (!enabled(i)) return;
    const v = opts[i].value;
    if (value === undefined) setInner(v);
    setOpen(false);
    if (v !== current) onChange?.(v);
  };

  // Chiude al clic fuori.
  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('pointerdown', onDown);
    return () => document.removeEventListener('pointerdown', onDown);
  }, [open]);

  // Apre verso l'alto se sotto non c'è spazio.
  useLayoutEffect(() => {
    if (!open || !triggerRef.current || !listRef.current) return;
    const r = triggerRef.current.getBoundingClientRect();
    const h = listRef.current.offsetHeight;
    setUp(window.innerHeight - r.bottom < h + 12 && r.top > window.innerHeight - r.bottom);
  }, [open]);

  // La voce attiva resta visibile mentre si scorre con le frecce.
  useEffect(() => {
    if (!open || active < 0) return;
    document.getElementById(optId(active))?.scrollIntoView({ block: 'nearest' });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, active]);

  const typeAhead = (key: string) => {
    const now = Date.now();
    const t = typed.current;
    t.text = now - t.at > 600 ? key : t.text + key;
    t.at = now;
    const q = t.text.toLowerCase();
    const start = open ? active : selectedIndex;
    const order = [...opts.keys()].map((k) => (k + start + 1) % opts.length);
    const hit = order.find((i) => enabled(i) && opts[i].text.toLowerCase().startsWith(q));
    if (hit === undefined) return;
    if (open) setActive(hit);
    else choose(hit);
  };

  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>) => {
    if (disabled) return;
    const k = e.key;
    if (!open) {
      if (k === 'ArrowDown' || k === 'ArrowUp' || k === 'Enter' || k === ' ') {
        e.preventDefault();
        show(k === 'ArrowUp' && !enabled(selectedIndex) ? last() : undefined);
      } else if (k === 'Home') { e.preventDefault(); show(first()); }
      else if (k === 'End') { e.preventDefault(); show(last()); }
      else if (k.length === 1 && !e.metaKey && !e.ctrlKey && !e.altKey) typeAhead(k);
      return;
    }
    if (k === 'ArrowDown') { e.preventDefault(); setActive((a) => step(a, 1)); }
    else if (k === 'ArrowUp') { e.preventDefault(); if (e.altKey) choose(active); else setActive((a) => step(a, -1)); }
    else if (k === 'Home') { e.preventDefault(); setActive(first()); }
    else if (k === 'End') { e.preventDefault(); setActive(last()); }
    else if (k === 'PageDown' || k === 'PageUp') {
      e.preventDefault();
      const dir = k === 'PageDown' ? 1 : -1;
      setActive((a) => { let i = a; for (let n = 0; n < 8; n++) i = step(i, dir); return i; });
    }
    else if (k === 'Enter' || (k === ' ' && !typed.current.text.trim())) { e.preventDefault(); choose(active); }
    else if (k === 'Escape') { e.preventDefault(); setOpen(false); }
    else if (k === 'Tab') setOpen(false);
    else if (k.length === 1 && !e.metaKey && !e.ctrlKey && !e.altKey) { e.preventDefault(); typeAhead(k); }
  };

  const isFilter = variant === 'filter';
  const isActive = isFilter && current !== emptyValue;

  return (
    <div ref={rootRef} className={cx('al-select', isFilter ? 'al-select-filter' : 'al-select-field', className)}>
      {name !== undefined && <input type="hidden" name={name} value={current} />}
      <button
        ref={triggerRef}
        type="button"
        id={baseId}
        role="combobox"
        className="al-select-trigger"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        aria-activedescendant={open && active >= 0 ? optId(active) : undefined}
        // Nel filtro il nome è l'etichetta interna + il valore; nel campo lo dà la <label> di Field.
        aria-labelledby={isFilter && label ? `${labelId} ${valueId}` : undefined}
        aria-describedby={describedBy}
        aria-invalid={invalid || undefined}
        aria-required={required || undefined}
        data-active={isActive || undefined}
        disabled={disabled}
        onClick={() => (open ? setOpen(false) : show())}
        onKeyDown={onKeyDown}
      >
        {isFilter && label && <span className="al-select-label" id={labelId}>{label}</span>}
        <span className={cx('al-select-value', !selected && 'al-select-placeholder')} id={valueId}>
          {selected ? selected.label : placeholder}
        </span>
        {isFilter && selected?.count !== undefined && <span className="al-select-count">{selected.count}</span>}
        <span className="al-select-chevron" aria-hidden="true"><Icon name="chevron-down" size={16} /></span>
      </button>
      <ul
        ref={listRef}
        id={listId}
        role="listbox"
        aria-labelledby={isFilter && label ? labelId : baseId}
        className={cx('al-select-pop', up && 'al-select-pop-up')}
        hidden={!open}
        tabIndex={-1}
      >
        {opts.map((o, i) => (
          <li
            key={o.value}
            id={optId(i)}
            role="option"
            aria-selected={i === selectedIndex}
            aria-disabled={o.disabled || undefined}
            data-active={i === active || undefined}
            className="al-select-opt"
            onPointerMove={() => enabled(i) && active !== i && setActive(i)}
            onPointerDown={(e) => e.preventDefault() /* il focus resta sul bottone */}
            onClick={() => { choose(i); triggerRef.current?.focus(); }}
          >
            <span className="al-select-check" aria-hidden="true">{i === selectedIndex && <Icon name="check" size={14} />}</span>
            <span className="al-select-opt-text">
              <span className="al-select-opt-label">{o.label}</span>
              {o.hint && <span className="al-select-opt-hint">{o.hint}</span>}
            </span>
            {o.count !== undefined && <span className="al-select-count">{o.count}</span>}
          </li>
        ))}
      </ul>
    </div>
  );
}
