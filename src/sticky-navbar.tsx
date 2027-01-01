'use client';

import { useEffect, useId, useRef, useState, type CSSProperties, type FocusEvent } from 'react';
import { Button, cx } from './primitives.js';
import { Navbar, type NavItem } from './layout.js';

const COMPACT = 80; // oltre questa soglia la navbar diventa compatta
const FULL = 24; // sotto questa torna piena (due soglie: niente sfarfallio al limite)

type MenuLink = { label: string; href?: string };

/** Le voci di un menu, a colonne o a tendina, in un solo elenco per il telefono. */
function subLinks(item: NavItem): MenuLink[] | null {
  if (item.dropdown) return item.dropdown.flatMap((s) => s.items);
  if (item.menu) return item.menu.flatMap((c) => c.items).map((it) => (typeof it === 'string' ? { label: it } : it));
  return null;
}

/**
 * Navbar dei siti: in cima è larga quanto la pagina, appena scorri si stacca dai bordi, si stringe, diventa di vetro
 * e al posto del lettering mostra l'icona Snodo. Su telefono il bottone apre un menu a tutto schermo.
 * `clear`: in cima trasparente, sopra la foto dell'apertura (che deve salire sotto la barra di `--nav-h`).
 */
export function StickyNavbar({ items, cta, clear, homeHref, email, className }: {
  items: NavItem[]; cta?: { href: string; label: string }; clear?: boolean; homeHref?: string;
  /** Indirizzo in fondo al menu mobile. */
  email?: string; className?: string;
}) {
  const [open, setOpen] = useState(false);
  const [atTop, setAtTop] = useState(true);
  const wrap = useRef<HTMLDivElement>(null);
  const menu = useRef<HTMLDivElement>(null);
  const menuId = useId();

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const y = window.scrollY;
      setAtTop((top) => (top ? y < COMPACT : y < FULL));
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => { window.removeEventListener('scroll', onScroll); cancelAnimationFrame(raf); };
  }, []);

  // Menu aperto: pagina ferma, Esc chiude, focus sulla prima voce e poi di nuovo sul bottone.
  useEffect(() => {
    if (!open) return;
    const root = wrap.current;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    menu.current?.querySelector<HTMLElement>('a')?.focus({ preventScroll: true });
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false); };
    const mq = window.matchMedia('(min-width: 768px)');
    const onWide = () => { if (mq.matches) setOpen(false); };
    window.addEventListener('keydown', onKey);
    mq.addEventListener('change', onWide);
    return () => {
      document.body.style.overflow = overflow;
      window.removeEventListener('keydown', onKey);
      mq.removeEventListener('change', onWide);
      // Se il focus è già andato altrove (Tab oltre il menu) resta dov'è.
      const active = document.activeElement;
      if (!active || active === document.body || root?.contains(active)) root?.querySelector<HTMLElement>('.al-nav-menu')?.focus({ preventScroll: true });
    };
  }, [open]);

  const close = () => setOpen(false);
  // Il menu copre la pagina: se il focus esce da barra e menu, si chiude.
  const onBlur = (e: FocusEvent) => {
    if (open && e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) close();
  };
  const link = (it: MenuLink, i: number) => (it.href
    ? <a href={it.href} onClick={close} style={{ '--i': i } as CSSProperties}>{it.label}</a>
    : <span className="al-mnav-text">{it.label}</span>);

  return (
    <div ref={wrap} className={cx('al-sticky', !atTop && 'is-compact', open && 'is-menu-open', className)} onBlur={onBlur}>
      <Navbar items={items} cta={cta} homeHref={homeHref} clear={clear && atTop && !open} onMenu={() => setOpen((o) => !o)} menuOpen={open} menuId={menuId} />
      <div ref={menu} id={menuId} className={cx('al-mnav', open && 'is-open')}>
        <nav aria-label="Menu">
          <ul className="al-mnav-links">
            {items.map((item, i) => {
              const sub = subLinks(item);
              return (
                <li key={item.label}>
                  {sub ? (
                    <>
                      <p className="al-mnav-group">{item.label}</p>
                      <ul className="al-mnav-sub">{sub.map((it) => <li key={it.label}>{link(it, i)}</li>)}</ul>
                    </>
                  ) : link(item, i)}
                </li>
              );
            })}
          </ul>
        </nav>
        {(email || cta) && (
          <div className="al-mnav-foot">
            {email && <a className="al-mnav-mail" href={`mailto:${email}`}>{email}</a>}
            {cta && <Button size="lg" href={cta.href} onClick={close}>{cta.label}</Button>}
          </div>
        )}
      </div>
    </div>
  );
}
