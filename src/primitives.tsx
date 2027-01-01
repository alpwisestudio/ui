import type { ButtonHTMLAttributes, AnchorHTMLAttributes, ReactNode, CSSProperties } from 'react';
import { WORDMARK_GLYPHS, WORDMARK_VIEWBOX } from './wordmark-paths.js';

export const cx = (...c: Array<string | false | null | undefined>) => c.filter(Boolean).join(' ');

/* ---------- Kicker (etichetta) & square marker ---------- */
/** Etichetta sopra un titolo o un gruppo: peso 500, frase normale ("Come lavoriamo"), senza barra finale. */
export function Kicker({ children, className, style }: { children?: ReactNode; className?: string; style?: CSSProperties }) {
  return <span className={cx('al-kicker', className)} style={style}>{children}</span>;
}
/** @deprecated Usa `Kicker`: DM Mono non c'è più. Resta per compatibilità, stesso stile. */
export const Mono = Kicker;
export function Sq({ children = '+', on }: { children?: ReactNode; on?: boolean }) {
  return <span className={cx('al-sq', on && 'al-sq-on')} aria-hidden="true">{children}</span>;
}

/* ---------- Icon: 24 grid, 1.5 stroke ---------- */
const PATHS = {
  'arrow-right': 'M4 12h16M14 6l6 6-6 6', 'arrow-up-right': 'M7 17L17 7M8 7h9v9', plus: 'M12 5v14M5 12h14', minus: 'M5 12h14',
  check: 'M5 12.5l4.5 4.5L19 7.5', x: 'M6 6l12 12M18 6L6 18', menu: 'M4 8h16M4 16h16',
  globe: 'M3 12h18M12 3a9 9 0 100 18 9 9 0 000-18zM12 3c2.5 2.5 3.8 5.5 3.8 9s-1.3 6.5-3.8 9c-2.5-2.5-3.8-5.5-3.8-9S9.5 5.5 12 3z',
  code: 'M8 7l-5 5 5 5M16 7l5 5-5 5M14 4l-4 16', spark: 'M12 3l1.8 5.4L19 10l-5.2 1.6L12 17l-1.8-5.4L5 10l5.2-1.6z',
  layers: 'M12 3l9 5-9 5-9-5 9-5zM3 13l9 5 9-5', mail: 'M3 5h18v14H3zM3 6l9 7 9-7', clock: 'M12 7v5l3 2M12 3a9 9 0 100 18 9 9 0 000-18z',
  bolt: 'M13 2L4 14h7l-1 8 9-12h-7z', shield: 'M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z', chart: 'M4 20V10M10 20V4M16 20v-7M22 20H2',
  pin: 'M12 22s7-7 7-12a7 7 0 10-14 0c0 5 7 12 7 12zM12 12.5a2.5 2.5 0 100-5 2.5 2.5 0 000 5z',
  user: 'M12 12a4 4 0 100-8 4 4 0 000 8zM4 21c1-4 4.5-6 8-6s7 2 8 6',
  key: 'M21 2l-2 2m-7.61 7.61a5.5 5.5 0 11-7.778 7.778 5.5 5.5 0 017.777-7.777zm0 0L15.5 7.5m0 0l3 3L22 7l-3-3m-3.5 3.5L19 4',
  logout: 'M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4M16 17l5-5-5-5M21 12H9',
  chevrons: 'M7 15l5 5 5-5M7 9l5-5 5 5', 'panel-left': 'M4 5h16v14H4zM9 5v14', 'chevron-down': 'M6 9l6 6 6-6',
} as const;
export type IconName = keyof typeof PATHS;

export function Icon({ name, size = 20, label, className }: { name: IconName; size?: number; label?: string; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={label ? undefined : true} role={label ? 'img' : undefined} aria-label={label} className={className}>
      <path d={PATHS[name]} />
    </svg>
  );
}

/** Tasto della tastiera in un suggerimento: «Ctrl», «K», «⌘». Più tasti di fila, uno `Kbd` ciascuno. */
export function Kbd({ children, className }: { children: ReactNode; className?: string }) {
  return <kbd className={cx('al-kbd', className)}>{children}</kbd>;
}

/* ---------- Wordmark ---------- */
// Icona Snodo: il marchio per i formati piccoli (navbar compatta, favicon). Mezzo nodo, ripetuto ruotato di 180°.
const SNODO = 'M1 43H22Q38 43 48 53L64 69L56 77L42 63V92H31V67Q31 54 18 54H1Z';
// La "A" (prima lettera del wordmark) da sola: sostituita dall'icona Snodo, resta per compatibilità.
const MARK_VIEWBOX = [223, 642, 184, 175] as const;
// "Alpwise" senza "STUDIO" (7 lettere), alto quanto il wordmark: così la A ha la stessa scala nei due stati della navbar.
const WORD_VIEWBOX = [222, 631, 880, 236] as const;
const WORD_GLYPHS = 7;

/**
 * Wordmark completo "Alpwise STUDIO" (STUDIO con la regola di ProductLogo: Host Grotesk 500, 30/84, .12em, sulla linea di base),
 * `lockup="nav"` per "Alpwise" senza "STUDIO", `lockup="icon"` per l'icona Snodo (navbar compatta, favicon, formati piccoli).
 * `lockup="mark"`, la sola A, è deprecato: usa `icon`.
 */
export function Logo({ size = 24, color, className, lockup = 'full' }: { size?: number; color?: string; className?: string; lockup?: 'full' | 'mark' | 'nav' | 'icon' }) {
  if (lockup === 'icon') {
    return (
      <svg viewBox="0 0 100 100" height={size} width={size} role="img" aria-label="Alpwise Studio" className={cx('al-logo', 'al-logo-icon', className)} style={color ? { color } : undefined}>
        <g fill="currentColor" transform="translate(96.93922 3.06122) scale(-.93878 .93878)"><path d={SNODO} /><path transform="rotate(180 50 50)" d={SNODO} /></g>
      </svg>
    );
  }
  const [x0, y0, w, h] = lockup === 'mark' ? MARK_VIEWBOX : lockup === 'nav' ? WORD_VIEWBOX : WORDMARK_VIEWBOX;
  const glyphs = lockup === 'mark' ? WORDMARK_GLYPHS.slice(0, 1) : lockup === 'nav' ? WORDMARK_GLYPHS.slice(0, WORD_GLYPHS) : WORDMARK_GLYPHS;
  return (
    <svg viewBox={`${x0} ${y0} ${w} ${h}`} height={size} width={(size * w) / h} role="img" aria-label="Alpwise Studio"
      preserveAspectRatio={lockup === 'nav' ? 'xMinYMid slice' : undefined}
      className={cx('al-logo', lockup === 'nav' && 'al-logo-nav', className)} style={color ? { color } : undefined}>
      <g fill="currentColor">
        {glyphs.map(([x, y, d], i) => (
          <path key={i} transform={`translate(${x} ${y})`} d={d} className={lockup === 'nav' && i > 0 ? 'al-logo-rest' : undefined} />
        ))}
      </g>
    </svg>
  );
}

/* ---------- Button ---------- */
/** `glass`: secondario sopra una foto o un pannello in vetro (testo bianco, fondo semitrasparente). */
export type ButtonVariant = 'primary' | 'inverse' | 'outline' | 'ghost' | 'danger' | 'light' | 'dark' | 'glass';
type BtnBase = { variant?: ButtonVariant; size?: 'sm' | 'md' | 'lg'; arrow?: boolean; loading?: boolean; className?: string; children?: ReactNode };
export type ButtonProps = BtnBase & (
  | ({ href: string } & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'className' | 'children'>)
  | ({ href?: undefined } & Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'className' | 'children'>)
);

export function Button(props: ButtonProps) {
  const { variant = 'primary', size = 'md', arrow, loading, className, children, ...rest } = props;
  const cls = cx('al-btn', `al-btn-${variant}`, size !== 'md' && `al-btn-${size}`, className);
  const inner = <>{children}{arrow && <span className="al-arr" aria-hidden="true"><Icon name="arrow-right" size={16} /></span>}</>;
  if ('href' in rest && rest.href) return <a {...(rest as AnchorHTMLAttributes<HTMLAnchorElement>)} className={cls}>{inner}</a>;
  const b = rest as ButtonHTMLAttributes<HTMLButtonElement>;
  return <button type="button" {...b} disabled={b.disabled || loading} aria-busy={loading || undefined} className={cls}>{inner}</button>;
}

/* ---------- Tag & Chip ---------- */
export function Tag({ tone = 'neutral', dot, children, className }: { tone?: 'neutral' | 'primary' | 'soft' | 'success' | 'warning' | 'danger'; dot?: boolean; children: ReactNode; className?: string }) {
  return <span className={cx('al-tag', tone !== 'neutral' && `al-tag-${tone}`, dot && 'al-tag-dot', className)}>{children}</span>;
}
/** Square sky tile with an icon, placed inline in a heading before the key word. */
export function Chip({ icon = 'spark' }: { icon?: IconName }) {
  return <span className="al-chip" aria-hidden="true"><Icon name={icon} /></span>;
}
/** Highlighted word inside a heading or lead. */
export function Hl({ children }: { children: ReactNode }) {
  return <span className="al-hl">{children}</span>;
}

/* ---------- Photo & Glass ---------- */
export type PhotoImage = { src: string; alt?: string; width?: number; height?: number };
type PhotoTone = 'top' | 'soft' | 'mid';
/**
 * Sezione con una foto a tutta larghezza: velo dal Notte al blu notte e 12 colonne hairline sopra, contenuto bianco.
 * `tone`: `top` per le aperture (più scura in alto, sotto la navbar), `soft` per pannelli, `mid` per sezioni interne.
 * Passa `image` per un <img> semplice, oppure metti tu come primo figlio un'immagine con classe `al-photo-img` (es. next/image).
 */
export function Photo({ as: Tag = 'section', image, tone = 'top', grid = true, className, style, children, ...rest }: {
  as?: 'section' | 'div' | 'header' | 'article'; image?: PhotoImage; tone?: PhotoTone; grid?: boolean; className?: string; style?: CSSProperties; children?: ReactNode;
  id?: string; 'aria-label'?: string; 'aria-labelledby'?: string;
}) {
  return (
    <Tag {...rest} className={cx('al-photo', tone !== 'top' && `al-photo-${tone}`, !grid && 'al-photo-nogrid', className)} style={style}>
      {image && <img className="al-photo-img" src={image.src} alt={image.alt ?? ''} width={image.width} height={image.height} loading="lazy" decoding="async" />}
      {children}
    </Tag>
  );
}

/** Pannello in vetro sopra una foto. Dentro, campi e testi del pacchetto diventano chiari: mai campi neri sul vetro. */
export function Glass({ as: Tag = 'div', className, style, children }: { as?: 'div' | 'form' | 'aside' | 'section'; className?: string; style?: CSSProperties; children?: ReactNode }) {
  return <Tag className={cx('al-glass', className)} style={style}>{children}</Tag>;
}
