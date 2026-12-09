'use client';

import { useEffect, useId, useRef, useState } from 'react';
import { cx, Sq } from './primitives.js';

export type NavMenuItem = { label: string; href: string; description?: string; current?: boolean };
export type NavMenuSection = { title?: string; items: NavMenuItem[] };

/**
 * Voce della navbar che apre un menu a tendina di link, a sezioni, ognuno con una riga di descrizione.
 * Il bottone ha `aria-expanded`; Esc chiude e riporta il focus sul bottone, un clic fuori o su un link chiude,
 * le frecce su e giù passano da un link all'altro. Il pannello è sempre su fondo pieno, anche sulla navbar `clear` sopra una foto.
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
          {sections.map((s, i) => (
            <div key={s.title ?? i} className="al-navmenu-section">
              {s.title && <p className="al-navmenu-title">{s.title}</p>}
              <ul>
                {s.items.map((it) => (
                  <li key={it.href}>
                    <a className="al-navmenu-link" href={it.href} aria-current={it.current ? 'page' : undefined} onClick={() => setOpen(false)}>
                      <span className="al-navmenu-label">{it.label}</span>
                      {it.description && <span className="al-navmenu-desc">{it.description}</span>}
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
