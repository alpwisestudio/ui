'use client';

import { useState, type ReactNode } from 'react';
import { Button, cx, Icon, Kicker, Logo, Sq } from './primitives.js';
import { Tree, type TreeItem } from './data.js';
import { NavMenu, type NavMenuSection } from './navmenu.js';

export type NavItem = {
  label: string; href?: string;
  /** Pannello largo a colonne di link semplici, sotto tutta la barra. */
  menu?: { title: string; items: TreeItem[] }[];
  /** Menu a tendina di link con descrizione, sotto la voce (`NavMenu`). */
  dropdown?: NavMenuSection[];
};

export function Navbar({ items, cta, clear, openMenu, homeHref = '/', onMenu, menuOpen, menuId, className }: {
  items: NavItem[]; cta?: { href: string; label: string }; clear?: boolean; openMenu?: string; homeHref?: string; onMenu?: () => void;
  /** Stato del menu mobile, per il bottone (aria-expanded, etichetta, icona). */
  menuOpen?: boolean; menuId?: string; className?: string;
}) {
  const [open, setOpen] = useState<string | null>(openMenu ?? null);
  const active = items.find((i) => i.label === open && i.menu);
  return (
    <header className={cx('al-nav', clear && 'al-nav-clear', className)}>
      <a href={homeHref} aria-label="Alpwise Studio, home" style={{ display: 'inline-flex', color: 'inherit' }}><Logo size={32} lockup="nav" /></a>
      <nav aria-label="Principale">
        <ul className="al-nav-links">
          {items.map((it) => (
            it.dropdown ? <NavMenu key={it.label} label={it.label} sections={it.dropdown} /> : (
            <li key={it.label}>
              {it.menu ? (
                <button className="al-nav-item" aria-expanded={open === it.label} onClick={() => setOpen(open === it.label ? null : it.label)}>
                  {it.label}<Sq>{open === it.label ? '−' : '+'}</Sq>
                </button>
              ) : (
                <a className="al-nav-item" href={it.href}>{it.label}</a>
              )}
            </li>
            )
          ))}
        </ul>
      </nav>
      <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
        {cta && <Button href={cta.href} size="sm" variant={clear ? 'glass' : 'primary'} className="al-nav-cta">{cta.label}</Button>}
        <button type="button" className="al-icon-btn al-nav-menu" aria-label={menuOpen ? 'Chiudi menu' : 'Apri menu'}
          aria-expanded={menuOpen ?? undefined} aria-controls={menuId} onClick={onMenu}><Icon name={menuOpen ? 'x' : 'menu'} /></button>
      </div>
      {active?.menu && <div className="al-mega">{active.menu.map((c) => <Tree key={c.title} title={c.title} items={c.items} />)}</div>}
    </header>
  );
}

/**
 * Footer sempre scuro: etichetta, frase grande e bottone; colonne di link; riga legale; wordmark quasi trasparente in fondo.
 * `note` accetta anche link (Privacy, Cookie, Torna su).
 */
export function Footer({ kicker = 'Alpwise Studio', tagline, cta, columns, legal, note }: {
  kicker?: string; tagline?: ReactNode; cta?: { href: string; label: string }; columns: { title: string; links: TreeItem[] }[]; legal?: ReactNode; note?: ReactNode;
}) {
  return (
    <footer className="al-footer">
      <div className="al-footer-inner al-container">
        <div className="al-footer-grid">
          <div>
            {kicker && <Kicker className="al-footer-kicker">{kicker}</Kicker>}
            {tagline && <p className="al-footer-tagline">{tagline}</p>}
            {cta && <Button size="lg" href={cta.href}>{cta.label}</Button>}
          </div>
          {columns.map((c) => <Tree key={c.title} title={c.title} items={c.links} />)}
        </div>
        {(legal || note) && <div className="al-footer-bottom"><span>{legal}</span><span>{note}</span></div>}
        <span className="al-footer-word" aria-hidden="true"><Logo size={100} /></span>
      </div>
    </footer>
  );
}
