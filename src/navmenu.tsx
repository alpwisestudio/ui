'use client';

import { useEffect, useId, useRef, useState } from 'react';
import type { CSSProperties } from 'react';
import { cx, Icon, Sq } from './primitives.js';

export type NavMenuItem = { label: string; href: string; description?: string; current?: boolean };
export type NavMenuSection = { title?: string; items: NavMenuItem[] };

/**
 * Voce della navbar che apre un menu a tendina di link, a sezioni, ognuno con una riga di descrizione.
 * Il bottone ha `aria-expanded`; Esc chiude e riporta il focus sul bottone, un clic fuori o su un link chiude,
 * le frecce su e giù passano da un link all'altro. Il pannello è in vetro (fondo Notte semitrasparente, sfocatura, bordo luminoso) come la navbar compatta, quindi si legge anche sopra una foto; entra con un velo che scende e le voci salgono una dopo l'altra.
 */
export function NavMenu({ label, sections, className }: { label: string; sections: NavMenuSection[]; className?: string }) {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLLIElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const id = useId();

  useEffect(() => {
    if (!open) return;
    const onPointer = (e: PointerEvent) => { if (!root.current?.contains(e.target as Node)) setOpen(false); };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { setOpen(false); button.current?.focus(); }
    };
    document.addEventListener('pointerdown', onPointer);
    document.addEventListener('keydown', onKey);
    return () => { document.removeEventListener('pointerdown', onPointer); document.removeEventListener('keydown', onKey); };
  }, [open]);

  const links = () => Array.from(root.current?.querySelectorAll<HTMLElement>('.al-navmenu-link') ?? []);
  const onArrow = (e: React.KeyboardEvent) => {
    if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return;
    e.preventDefault();
    if (!open) { setOpen(true); requestAnimationFrame(() => links()[e.key === 'ArrowDown' ? 0 : links().length - 1]?.focus()); return; }
    const all = links();
    const at = all.indexOf(document.activeElement as HTMLElement);
    const next = e.key === 'ArrowDown' ? at + 1 : at - 1;
    if (next < 0) button.current?.focus();
    else all[Math.min(next, all.length - 1)]?.focus();
  };

  return (
    <li ref={root} className={cx('al-navmenu', className)} onKeyDown={onArrow}
      onBlur={(e) => { if (open && !root.current?.contains(e.relatedTarget as Node | null)) setOpen(false); }}>
      <button ref={button} type="button" className="al-nav-item" aria-expanded={open} aria-controls={id} onClick={() => setOpen((o) => !o)}>
        {label}<Sq>{open ? '−' : '+'}</Sq>
      </button>
      {open && (
        <div id={id} className="al-navmenu-panel" role="group" aria-label={label}>
          {sections.map((s, si) => (
            <div key={s.title ?? si} className="al-navmenu-section">
              {s.title && <p className="al-navmenu-title">{s.title}</p>}
              <ul>
                {s.items.map((it, k) => (
                  <li key={it.href}>
                    <a className="al-navmenu-link" href={it.href} aria-current={it.current ? 'page' : undefined} onClick={() => setOpen(false)}
                      style={{ '--i': k + (si ? sections[0].items.length : 0) } as CSSProperties}>
                      <span className="al-navmenu-label">{it.label}</span>
                      {it.description && <span className="al-navmenu-desc">{it.description}</span>}
                      <span className="al-navmenu-arr" aria-hidden="true"><Icon name="arrow-right" /></span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}
    </li>
  );
}
